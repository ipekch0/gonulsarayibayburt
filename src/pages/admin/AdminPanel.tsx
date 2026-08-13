import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api, formatPrice, type MenuData, type MenuItem } from '../../lib/api'

type Draft = {
  id?: string
  name: string
  category: string
  description: string
  price: string
  popular: boolean
  available: boolean
  tags: string
}

const emptyDraft = (category = 'Kahvaltılar'): Draft => ({
  name: '',
  category,
  description: '',
  price: '',
  popular: false,
  available: true,
  tags: '',
})

function toDraft(item: MenuItem): Draft {
  return {
    id: item.id,
    name: item.name,
    category: item.category,
    description: item.description,
    price: item.price ? String(item.price) : '',
    popular: item.popular,
    available: item.available,
    tags: item.tags?.join(', ') || '',
  }
}

export function AdminPanel() {
  const navigate = useNavigate()
  const [checking, setChecking] = useState(true)
  const [menu, setMenu] = useState<MenuData | null>(null)
  const [filter, setFilter] = useState('Tümü')
  const [query, setQuery] = useState('')
  const [draft, setDraft] = useState<Draft | null>(null)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    const data = await api.getAdminMenu()
    setMenu(data)
  }, [])

  useEffect(() => {
    let alive = true
    ;(async () => {
      try {
        const session = await api.getSession()
        if (!session.authenticated) {
          navigate('/admin/giris', { replace: true })
          return
        }
        await load()
      } catch {
        navigate('/admin/giris', { replace: true })
      } finally {
        if (alive) setChecking(false)
      }
    })()
    return () => {
      alive = false
    }
  }, [load, navigate])

  const categories = useMemo(() => {
    if (!menu) return []
    return ['Tümü', ...menu.categories]
  }, [menu])

  const filtered = useMemo(() => {
    if (!menu) return []
    const q = query.trim().toLowerCase()
    return menu.items.filter((item) => {
      const catOk = filter === 'Tümü' || item.category === filter
      const searchOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      return catOk && searchOk
    })
  }, [menu, filter, query])

  const flash = (text: string) => {
    setMessage(text)
    window.setTimeout(() => setMessage(''), 2400)
  }

  const onLogout = async () => {
    try {
      await api.logout()
    } finally {
      navigate('/admin/giris', { replace: true })
    }
  }

  const onSave = async (e: FormEvent) => {
    e.preventDefault()
    if (!draft) return
    setSaving(true)
    setError('')
    try {
      const payload = {
        name: draft.name,
        category: draft.category,
        description: draft.description,
        price: Number(draft.price || 0),
        popular: draft.popular,
        available: draft.available,
        tags: draft.tags,
      }
      const res = draft.id
        ? await api.updateItem(draft.id, payload)
        : await api.createItem(payload)
      setMenu(res.menu)
      setDraft(null)
      flash(draft.id ? 'Ürün güncellendi.' : 'Ürün eklendi.')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Kayıt başarısız.')
    } finally {
      setSaving(false)
    }
  }

  const onDelete = async (item: MenuItem) => {
    if (!window.confirm(`“${item.name}” silinsin mi?`)) return
    try {
      const res = await api.deleteItem(item.id)
      setMenu(res.menu)
      flash('Ürün silindi.')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Silinemedi.')
    }
  }

  const toggleAvailable = async (item: MenuItem) => {
    try {
      const res = await api.updateItem(item.id, {
        ...item,
        available: !item.available,
      })
      setMenu(res.menu)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Güncellenemedi.')
    }
  }

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0f0e0c] text-white/50">
        Oturum kontrol ediliyor…
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0f0e0c] text-[#f3efe8]">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0f0e0c]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 md:px-8">
          <div>
            <p className="text-[0.65rem] uppercase tracking-[0.24em] text-[#c9a04a]">
              Gönül Sarayı · Menü Paneli
            </p>
            <h1 className="font-display text-2xl font-semibold md:text-3xl">
              Menü Yönetimi
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to="/menu"
              className="border border-white/15 px-3 py-2 text-[0.68rem] uppercase tracking-[0.14em] text-white/70 transition hover:border-[#c9a04a] hover:text-[#e2c57a]"
            >
              Menüyü Gör
            </Link>
            <button
              type="button"
              onClick={onLogout}
              className="bg-white/10 px-3 py-2 text-[0.68rem] uppercase tracking-[0.14em] transition hover:bg-white/15"
            >
              Çıkış
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8 md:px-8 md:py-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-white/50">
              {menu?.items.length ?? 0} ürün · son güncelleme{' '}
              {menu?.updatedAt
                ? new Date(menu.updatedAt).toLocaleString('tr-TR')
                : '—'}
            </p>
            {message && (
              <p className="mt-1 text-sm text-[#c9a04a]">{message}</p>
            )}
            {error && (
              <p className="mt-1 text-sm text-[#e8a090]">{error}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() =>
              setDraft(emptyDraft(menu?.categories[0] || 'Kahvaltılar'))
            }
            className="bg-[#c9a04a] px-5 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#12100e] transition hover:bg-[#e2c57a]"
          >
            + Yeni Ürün
          </button>
        </div>

        <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`shrink-0 px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.12em] transition ${
                  filter === cat
                    ? 'bg-[#c9a04a] text-[#12100e]'
                    : 'bg-white/5 text-white/60 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ürün ara…"
            className="w-full border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-[#c9a04a] md:ml-auto md:max-w-xs"
          />
        </div>

        <div className="mt-6 overflow-hidden border border-white/10">
          <div className="hidden grid-cols-[1.4fr_0.8fr_0.5fr_0.7fr_auto] gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3 text-[0.65rem] uppercase tracking-[0.16em] text-white/40 md:grid">
            <span>Ürün</span>
            <span>Kategori</span>
            <span>Fiyat</span>
            <span>Durum</span>
            <span className="text-right">İşlem</span>
          </div>

          <ul className="divide-y divide-white/10">
            {filtered.map((item) => (
              <li
                key={item.id}
                className="grid gap-3 px-4 py-4 md:grid-cols-[1.4fr_0.8fr_0.5fr_0.7fr_auto] md:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium">{item.name}</p>
                    {item.popular && (
                      <span className="bg-[#c9a04a]/20 px-1.5 py-0.5 text-[0.6rem] uppercase tracking-[0.12em] text-[#e2c57a]">
                        Popüler
                      </span>
                    )}
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm text-white/45">
                    {item.description || '—'}
                  </p>
                </div>
                <p className="text-sm text-white/60">{item.category}</p>
                <p className="text-sm">{formatPrice(item.price)}</p>
                <button
                  type="button"
                  onClick={() => toggleAvailable(item)}
                  className={`w-fit px-2.5 py-1 text-[0.65rem] uppercase tracking-[0.12em] ${
                    item.available
                      ? 'bg-emerald-500/15 text-emerald-300'
                      : 'bg-white/10 text-white/40'
                  }`}
                >
                  {item.available ? 'Yayında' : 'Gizli'}
                </button>
                <div className="flex gap-2 md:justify-end">
                  <button
                    type="button"
                    onClick={() => setDraft(toDraft(item))}
                    className="border border-white/15 px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.12em] transition hover:border-[#c9a04a]"
                  >
                    Düzenle
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(item)}
                    className="border border-red-400/30 px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.12em] text-red-300 transition hover:bg-red-500/10"
                  >
                    Sil
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {filtered.length === 0 && (
            <p className="px-4 py-10 text-center text-sm text-white/40">
              Ürün bulunamadı.
            </p>
          )}
        </div>
      </main>

      {draft && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 md:items-center">
          <form
            onSubmit={onSave}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto border border-white/10 bg-[#171411] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[0.65rem] uppercase tracking-[0.2em] text-[#c9a04a]">
                  {draft.id ? 'Düzenle' : 'Yeni ürün'}
                </p>
                <h2 className="mt-1 font-display text-3xl">
                  {draft.id ? 'Ürünü güncelle' : 'Ürün ekle'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDraft(null)}
                className="text-white/40 transition hover:text-white"
              >
                Kapat
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <Field label="Ürün adı">
                <input
                  required
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  className="field"
                />
              </Field>
              <Field label="Kategori">
                <input
                  required
                  list="admin-categories"
                  value={draft.category}
                  onChange={(e) =>
                    setDraft({ ...draft, category: e.target.value })
                  }
                  className="field"
                />
                <datalist id="admin-categories">
                  {menu?.categories.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
              </Field>
              <Field label="Açıklama">
                <textarea
                  rows={3}
                  value={draft.description}
                  onChange={(e) =>
                    setDraft({ ...draft, description: e.target.value })
                  }
                  className="field resize-none"
                />
              </Field>
              <Field label="Fiyat (₺)">
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={draft.price}
                  onChange={(e) => setDraft({ ...draft, price: e.target.value })}
                  className="field"
                  placeholder="0 = fiyat sorunuz"
                />
              </Field>
              <Field label="Etiketler (virgülle)">
                <input
                  value={draft.tags}
                  onChange={(e) => setDraft({ ...draft, tags: e.target.value })}
                  className="field"
                  placeholder="Popüler, 2 Kişilik"
                />
              </Field>
              <div className="flex flex-wrap gap-5 pt-1">
                <label className="flex items-center gap-2 text-sm text-white/70">
                  <input
                    type="checkbox"
                    checked={draft.popular}
                    onChange={(e) =>
                      setDraft({ ...draft, popular: e.target.checked })
                    }
                  />
                  Popüler
                </label>
                <label className="flex items-center gap-2 text-sm text-white/70">
                  <input
                    type="checkbox"
                    checked={draft.available}
                    onChange={(e) =>
                      setDraft({ ...draft, available: e.target.checked })
                    }
                  />
                  Sitede yayınla
                </label>
              </div>
            </div>

            {error && <p className="mt-4 text-sm text-[#e8a090]">{error}</p>}

            <div className="mt-8 flex gap-2">
              <button
                type="submit"
                disabled={saving}
                className="flex-1 bg-[#c9a04a] py-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#12100e] disabled:opacity-50"
              >
                {saving ? 'Kaydediliyor…' : 'Kaydet'}
              </button>
              <button
                type="button"
                onClick={() => setDraft(null)}
                className="px-5 py-3 text-[0.72rem] uppercase tracking-[0.16em] text-white/50"
              >
                İptal
              </button>
            </div>
          </form>
        </div>
      )}

      <style>{`
        .field {
          margin-top: 0.4rem;
          width: 100%;
          border: 0;
          border-bottom: 1px solid rgba(255,255,255,0.18);
          background: transparent;
          padding: 0.65rem 0;
          color: #f3efe8;
          outline: none;
        }
        .field:focus {
          border-color: #c9a04a;
        }
      `}</style>
    </div>
  )
}

function Field({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <label className="block">
      <span className="text-[0.65rem] uppercase tracking-[0.16em] text-white/40">
        {label}
      </span>
      {children}
    </label>
  )
}
