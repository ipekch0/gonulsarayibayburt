import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../../lib/api'

export function AdminLogin() {
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await api.login(password)
      navigate('/admin', { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Giriş başarısız.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#12100e] text-[#f4f0ea]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(201,160,74,0.16),transparent_45%),radial-gradient(ellipse_at_90%_80%,rgba(91,122,132,0.18),transparent_40%)]" />
      <div className="relative mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-16">
        <Link
          to="/"
          className="mb-10 text-[0.7rem] uppercase tracking-[0.22em] text-white/45 transition hover:text-[#e2c57a]"
        >
          ← Siteye dön
        </Link>

        <img
          src="/logo.png"
          alt="Gönül Sarayı"
          className="mb-6 h-16 w-16 rounded-full"
        />
        <p className="text-[0.7rem] uppercase tracking-[0.28em] text-[#c9a04a]">
          Menü Yönetimi
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
          Yönetici Girişi
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-white/55">
          Bu panel yalnızca menüyü düzenlemek içindir. Şifre sunucuda hash’li
          saklanır; 5 hatalı denemede 30 dk kilitlenir. Yeni giriş eski oturumu
          düşürür.
        </p>

        <form
          onSubmit={onSubmit}
          className="mt-10 border border-white/10 bg-white/[0.03] p-6 backdrop-blur"
        >
          <label className="block">
            <span className="text-[0.68rem] uppercase tracking-[0.18em] text-white/45">
              Şifre
            </span>
            <input
              type="password"
              autoFocus
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full border-0 border-b border-white/20 bg-transparent py-3 text-lg text-white outline-none transition focus:border-[#c9a04a]"
              placeholder="••••••••••••"
            />
          </label>

          {error && (
            <p className="mt-4 text-sm text-[#e8a090]" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || !password}
            className="mt-8 w-full bg-[#c9a04a] py-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[#12100e] transition hover:bg-[#e2c57a] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? 'Kontrol ediliyor…' : 'Panele Gir'}
          </button>
        </form>
      </div>
    </div>
  )
}
