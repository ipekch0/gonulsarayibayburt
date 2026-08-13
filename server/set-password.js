import bcrypt from 'bcryptjs'
import crypto from 'crypto'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const envPath = path.join(__dirname, '..', '.env')

const input = process.argv[2]
const password =
  input && input.length >= 10
    ? input
    : crypto.randomBytes(12).toString('base64url')

if (input && input.length < 10) {
  console.error('Şifre en az 10 karakter olmalı.')
  process.exit(1)
}

const hash = bcrypt.hashSync(password, 12)
const secret = crypto.randomBytes(48).toString('hex')

let env = fs.existsSync(envPath) ? fs.readFileSync(envPath, 'utf8') : ''
const lines = env
  .split('\n')
  .filter(
    (line) =>
      !line.startsWith('ADMIN_PASSWORD=') &&
      !line.startsWith('ADMIN_PASSWORD_HASH=') &&
      !line.startsWith('SESSION_SECRET='),
  )
  .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))

const next = [
  ...lines.filter(Boolean),
  `ADMIN_PASSWORD_HASH=${hash}`,
  `SESSION_SECRET=${secret}`,
  env.includes('PORT=') ? null : 'PORT=8787',
]
  .filter(Boolean)
  .join('\n')
  .concat('\n')

fs.writeFileSync(envPath, next, 'utf8')

// Eski oturumları düşür
const sessionPath = path.join(__dirname, 'session.json')
if (fs.existsSync(sessionPath)) fs.unlinkSync(sessionPath)

console.log('')
console.log('Şifre güncellendi. Düz şifre .env içinde TUTULMUYOR (sadece hash).')
console.log('Yeni yönetici şifresi (bir yere kaydet, tekrar gösterilmez):')
console.log(password)
console.log('')
console.log('Sunucuyu yeniden başlat: npm run dev')
console.log('')
