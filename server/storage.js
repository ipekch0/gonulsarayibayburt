import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { Redis } from '@upstash/redis'
import { put, list } from '@vercel/blob'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const MENU_PATH = path.join(__dirname, 'menu.json')
const BLOB_PATHNAME = 'gonul-sarayi/menu.json'
const REDIS_KEY = 'gonul-sarayi:menu'

function seedMenu() {
  return JSON.parse(fs.readFileSync(MENU_PATH, 'utf8'))
}

function hasRedis() {
  return Boolean(
    process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN,
  )
}

function hasBlob() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN)
}

function redis() {
  return new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL,
    token: process.env.UPSTASH_REDIS_REST_TOKEN,
  })
}

async function readFromBlob() {
  try {
    const listed = await list({
      prefix: BLOB_PATHNAME,
      limit: 10,
      token: process.env.BLOB_READ_WRITE_TOKEN,
    })
    const blob = listed.blobs.find((b) => b.pathname === BLOB_PATHNAME)
    if (!blob?.url) return null
    const res = await fetch(blob.url, { cache: 'no-store' })
    if (!res.ok) return null
    return res.json()
  } catch (err) {
    console.error('blob read failed', err)
    return null
  }
}

async function writeToBlob(menu) {
  await put(BLOB_PATHNAME, JSON.stringify(menu, null, 2), {
    access: 'public',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json',
    token: process.env.BLOB_READ_WRITE_TOKEN,
  })
}

export function storageMode() {
  if (hasRedis()) return 'redis'
  if (hasBlob()) return 'blob'
  return 'file'
}

export async function getMenu() {
  if (hasRedis()) {
    const data = await redis().get(REDIS_KEY)
    if (data) return typeof data === 'string' ? JSON.parse(data) : data
    const seed = seedMenu()
    await redis().set(REDIS_KEY, seed)
    return seed
  }

  if (hasBlob()) {
    const data = await readFromBlob()
    if (data) return data
    const seed = seedMenu()
    await writeToBlob(seed)
    return seed
  }

  if (!fs.existsSync(MENU_PATH)) return seedMenu()
  return JSON.parse(fs.readFileSync(MENU_PATH, 'utf8'))
}

export async function saveMenu(menu) {
  menu.updatedAt = new Date().toISOString()

  if (hasRedis()) {
    await redis().set(REDIS_KEY, menu)
    return menu
  }

  if (hasBlob()) {
    await writeToBlob(menu)
    return menu
  }

  // Vercel'de dosya sistemi kalıcı değil
  if (process.env.VERCEL) {
    throw new Error(
      'Menü kaydı için Vercel Blob veya Upstash Redis gerekli. Vercel → Storage → Blob oluşturun.',
    )
  }

  fs.writeFileSync(MENU_PATH, JSON.stringify(menu, null, 2), 'utf8')
  return menu
}
