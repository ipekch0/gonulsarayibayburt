import { loadEnv } from './loadEnv.js'
import app from './app.js'

loadEnv()

const PORT = Number(process.env.PORT || 8787)

app.listen(PORT, () => {
  console.log(`Menü API hazır: http://localhost:${PORT}`)
})
