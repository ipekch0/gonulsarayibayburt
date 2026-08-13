# Gönül Sarayı Bayburt

Kahvaltı · restaurant · tatlı sitesi + menü yönetim paneli.

## Canlı

- Site: https://gonulsarayibayburt.vercel.app
- Menü: https://gonulsarayibayburt.vercel.app/menu
- Admin: https://gonulsarayibayburt.vercel.app/admin/giris

## Yerel çalıştırma

```bash
npm install
cp .env.example .env
npm run set-password -- "EnAz10KarakterSifre"
npm run dev
```

- Site: http://localhost:5173
- API: http://localhost:8787

## Ortam değişkenleri

`.env` içine koyun (GitHub’a yüklenmez):

- `ADMIN_PASSWORD_HASH` — `npm run set-password` ile üretilir
- `SESSION_SECRET`
- Vercel’de menü kaydı için `BLOB_READ_WRITE_TOKEN` (veya Upstash Redis)

## Deploy

```bash
npx vercel --prod
```
