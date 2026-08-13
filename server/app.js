import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import bcrypt from 'bcryptjs'
import crypto from 'crypto'
import { SignJWT, jwtVerify } from 'jose'
import { loadEnv } from './loadEnv.js'
import { getMenu, saveMenu, storageMode } from './storage.js'

loadEnv()

const SESSION_SECRET =
  process.env.SESSION_SECRET || crypto.randomBytes(48).toString('hex')
const SECRET_KEY = new TextEncoder().encode(SESSION_SECRET)
const MAX_ATTEMPTS = 5
const LOCK_MS = 30 * 60 * 1000
const SESSION_MS = 8 * 60 * 60 * 1000
const COOKIE_NAME = 'gsb_admin'
const isProd = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL)

function resolvePasswordHash() {
  if (process.env.ADMIN_PASSWORD_HASH) return process.env.ADMIN_PASSWORD_HASH
  if (process.env.ADMIN_PASSWORD) {
    console.warn(
      '[güvenlik] ADMIN_PASSWORD düz metin. `npm run set-password` kullanın.',
    )
    return bcrypt.hashSync(process.env.ADMIN_PASSWORD, 12)
  }
  return null
}

const PASSWORD_HASH = resolvePasswordHash()
const loginAttempts = new Map()

export const app = express()
app.disable('x-powered-by')
app.use(
  cors({
    origin: true,
    credentials: true,
  }),
)
app.use(express.json({ limit: '256kb' }))
app.use(cookieParser())
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Referrer-Policy', 'no-referrer')
  res.setHeader('X-Frame-Options', 'DENY')
  next()
})

async function createSessionToken() {
  return new SignJWT({ role: 'admin' })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MS / 1000}s`)
    .setJti(crypto.randomUUID())
    .sign(SECRET_KEY)
}

async function verifySessionToken(token) {
  try {
    const { payload } = await jwtVerify(token, SECRET_KEY)
    return payload?.role === 'admin'
  } catch {
    return false
  }
}

function setAuthCookie(res, token) {
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isProd,
    maxAge: SESSION_MS,
    path: '/',
  })
}

function clearAuthCookie(res) {
  res.clearCookie(COOKIE_NAME, {
    path: '/',
    sameSite: 'lax',
    secure: isProd,
  })
}

async function requireAdmin(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME]
  if (!token || !(await verifySessionToken(token))) {
    return res.status(401).json({ error: 'Oturum geçersiz. Tekrar giriş yapın.' })
  }
  next()
}

function getClientKey(req) {
  return (
    req.headers['x-forwarded-for']?.toString().split(',')[0]?.trim() ||
    req.ip ||
    req.socket.remoteAddress ||
    'unknown'
  )
}

function getAttemptState(key) {
  const now = Date.now()
  let entry = loginAttempts.get(key)
  if (!entry || now > entry.resetAt) {
    entry = { count: 0, resetAt: now + LOCK_MS, lockedUntil: 0 }
    loginAttempts.set(key, entry)
  }
  return entry
}

function isLocked(entry) {
  return entry.lockedUntil && Date.now() < entry.lockedUntil
}

function registerFailure(entry) {
  entry.count += 1
  if (entry.count >= MAX_ATTEMPTS) {
    entry.lockedUntil = Date.now() + LOCK_MS
    entry.count = 0
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function slugify(text) {
  return String(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function normalizeItem(input, existingId) {
  const name = String(input.name || '').trim()
  const category = String(input.category || '').trim()
  if (!name || !category) throw new Error('Ürün adı ve kategori zorunlu.')

  const price = Number(input.price)
  return {
    id: existingId || slugify(name) || crypto.randomBytes(6).toString('hex'),
    name,
    category,
    description: String(input.description || '').trim(),
    price: Number.isFinite(price) && price >= 0 ? price : 0,
    popular: Boolean(input.popular),
    available: input.available === undefined ? true : Boolean(input.available),
    tags: Array.isArray(input.tags)
      ? input.tags.map((t) => String(t).trim()).filter(Boolean)
      : String(input.tags || '')
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
  }
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, storage: storageMode() })
})

app.get('/api/menu', async (_req, res) => {
  try {
    const menu = await getMenu()
    res.json({
      updatedAt: menu.updatedAt,
      categories: menu.categories,
      items: menu.items.filter((item) => item.available !== false),
    })
  } catch (err) {
    res.status(500).json({ error: err.message || 'Menü okunamadı.' })
  }
})

app.get('/api/session', async (req, res) => {
  const token = req.cookies?.[COOKIE_NAME]
  res.json({ authenticated: Boolean(token && (await verifySessionToken(token))) })
})

app.post('/api/login', async (req, res) => {
  if (!PASSWORD_HASH) {
    return res.status(503).json({
      error: 'Yönetici şifresi yapılandırılmamış. npm run set-password çalıştırın.',
    })
  }

  const key = getClientKey(req)
  const entry = getAttemptState(key)

  if (isLocked(entry)) {
    const mins = Math.ceil((entry.lockedUntil - Date.now()) / 60000)
    return res.status(429).json({
      error: `Çok fazla hatalı deneme. ${mins} dakika sonra tekrar deneyin.`,
    })
  }

  const password = String(req.body?.password || '')
  const ok = await bcrypt.compare(password, PASSWORD_HASH)
  if (!ok) {
    registerFailure(entry)
    await sleep(700 + Math.floor(Math.random() * 500))
    if (isLocked(entry)) {
      return res.status(429).json({
        error: 'Çok fazla hatalı deneme. 30 dakika kilitlendi.',
      })
    }
    const left = MAX_ATTEMPTS - entry.count
    return res.status(401).json({
      error: left > 0 ? `Şifre hatalı. Kalan deneme: ${left}` : 'Şifre hatalı.',
    })
  }

  loginAttempts.delete(key)
  const token = await createSessionToken()
  setAuthCookie(res, token)
  res.json({ ok: true, storage: storageMode() })
})

app.post('/api/logout', requireAdmin, (_req, res) => {
  clearAuthCookie(res)
  res.json({ ok: true })
})

app.get('/api/admin-menu', requireAdmin, async (_req, res) => {
  try {
    res.json(await getMenu())
  } catch (err) {
    res.status(500).json({ error: err.message || 'Menü okunamadı.' })
  }
})

app.post('/api/item', requireAdmin, async (req, res) => {
  try {
    const menu = await getMenu()
    let item = normalizeItem(req.body)
    if (menu.items.some((x) => x.id === item.id)) {
      item = { ...item, id: `${item.id}-${crypto.randomBytes(3).toString('hex')}` }
    }
    menu.items.unshift(item)
    if (!menu.categories.includes(item.category)) menu.categories.push(item.category)

    const saved = await saveMenu(menu)
    res.status(201).json({ item, menu: saved })
  } catch (err) {
    res.status(400).json({ error: err.message || 'Ekleme başarısız.' })
  }
})

app.put('/api/item', requireAdmin, async (req, res) => {
  try {
    const id = String(req.body?.id || '')
    if (!id) return res.status(400).json({ error: 'Ürün id zorunlu.' })

    const menu = await getMenu()
    const idx = menu.items.findIndex((item) => item.id === id)
    if (idx === -1) return res.status(404).json({ error: 'Ürün bulunamadı.' })

    const next = normalizeItem(req.body, menu.items[idx].id)
    menu.items[idx] = next
    if (!menu.categories.includes(next.category)) menu.categories.push(next.category)

    const saved = await saveMenu(menu)
    res.json({ item: next, menu: saved })
  } catch (err) {
    res.status(400).json({ error: err.message || 'Güncelleme başarısız.' })
  }
})

app.delete('/api/item', requireAdmin, async (req, res) => {
  try {
    const id = String(req.body?.id || req.query?.id || '')
    if (!id) return res.status(400).json({ error: 'Ürün id zorunlu.' })

    const menu = await getMenu()
    const before = menu.items.length
    menu.items = menu.items.filter((item) => item.id !== id)
    if (menu.items.length === before) {
      return res.status(404).json({ error: 'Ürün bulunamadı.' })
    }
    const saved = await saveMenu(menu)
    res.json({ ok: true, menu: saved })
  } catch (err) {
    res.status(400).json({ error: err.message || 'Silinemedi.' })
  }
})

app.put('/api/categories', requireAdmin, async (req, res) => {
  try {
    const categories = Array.isArray(req.body?.categories)
      ? req.body.categories.map((c) => String(c).trim()).filter(Boolean)
      : []
    if (!categories.length) {
      return res.status(400).json({ error: 'En az bir kategori gerekli.' })
    }
    const menu = await getMenu()
    menu.categories = [...new Set(categories)]
    const saved = await saveMenu(menu)
    res.json({ categories: saved.categories, menu: saved })
  } catch (err) {
    res.status(400).json({ error: err.message || 'Kategori güncellenemedi.' })
  }
})

export default app
