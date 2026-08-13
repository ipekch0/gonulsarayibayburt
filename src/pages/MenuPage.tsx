import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { api, formatPrice, type MenuData, type MenuItem } from '../lib/api'
import { site } from '../data'
import { Footer } from '../components/Footer'

export function MenuPage() {
  const [menu, setMenu] = useState<MenuData | null>(null)
  const [error, setError] = useState('')
  const [active, setActive] = useState('Tümü')
  const [query, setQuery] = useState('')

  useEffect(() => {
    api
      .getPublicMenu()
      .then((data) => {
        setMenu(data)
        setActive('Tümü')
      })
      .catch(() => setError('Menü şu an yüklenemedi. Lütfen biraz sonra tekrar deneyin.'))
  }, [])

  const categories = useMemo(() => {
    if (!menu) return []
    return ['Tümü', ...menu.categories]
  }, [menu])

  const items = useMemo(() => {
    if (!menu) return [] as MenuItem[]
    const q = query.trim().toLowerCase()
    return menu.items.filter((item) => {
      const catOk = active === 'Tümü' || item.category === active
      const searchOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      return catOk && searchOk
    })
  }, [menu, active, query])

  const grouped = useMemo(() => {
    const map = new Map<string, MenuItem[]>()
    for (const item of items) {
      const list = map.get(item.category) || []
      list.push(item)
      map.set(item.category, list)
    }
    return map
  }, [items])

  return (
    <div className="min-h-screen bg-foam">
      <header className="border-b border-espresso/10 bg-espresso text-foam">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 md:px-8">
          <Link to="/" className="group flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Gönül Sarayı"
              className="h-12 w-12 rounded-full"
            />
            <span>
              <p className="font-display text-2xl font-semibold tracking-tight transition group-hover:text-honey-soft md:text-3xl">
                {site.name}
              </p>
              <p className="text-[0.65rem] uppercase tracking-[0.28em] text-mist/70">
                Menü · {site.city}
              </p>
            </span>
          </Link>
          <Link
            to="/"
            className="text-[0.72rem] uppercase tracking-[0.18em] text-foam/70 transition hover:text-honey-soft"
          >
            Ana Sayfa
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.28em] text-river">
            Güncel Menü
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.6rem,6vw,4.2rem)] font-semibold leading-[1.05] text-espresso">
            Soframızdaki lezzetler
          </h1>
          <p className="mt-4 max-w-xl text-base font-light text-muted">
            Kahvaltıdan tatlıya tüm seçenekler. Fiyatlar panelden güncellenir;
            sıfır görünen ürünler için lütfen sorunuz.
          </p>
        </motion.div>

        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                className={`shrink-0 px-4 py-2 text-[0.7rem] uppercase tracking-[0.14em] transition ${
                  active === cat
                    ? 'bg-espresso text-foam'
                    : 'bg-stone text-espresso/70 hover:bg-espresso/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Menüde ara…"
            className="w-full border border-espresso/15 bg-white px-4 py-2.5 text-sm text-espresso outline-none transition focus:border-honey md:max-w-xs"
          />
        </div>

        {error && (
          <p className="mt-10 border border-espresso/10 bg-stone px-5 py-4 text-sm text-muted">
            {error}
          </p>
        )}

        {!error && !menu && (
          <p className="mt-16 text-sm uppercase tracking-[0.2em] text-muted">
            Menü yükleniyor…
          </p>
        )}

        <div className="mt-12 space-y-14">
          {[...grouped.entries()].map(([category, list]) => (
            <div key={category}>
              <div className="mb-6 flex items-end justify-between border-b border-espresso/10 pb-3">
                <h2 className="font-display text-3xl text-espresso md:text-4xl">
                  {category}
                </h2>
                <span className="text-[0.7rem] uppercase tracking-[0.18em] text-muted">
                  {list.length} ürün
                </span>
              </div>
              <ul className="divide-y divide-espresso/10">
                {list.map((item) => (
                  <li
                    key={item.id}
                    className="grid gap-2 py-5 md:grid-cols-[1fr_auto] md:items-start md:gap-8"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-2xl text-espresso">
                          {item.name}
                        </h3>
                        {item.popular && (
                          <span className="bg-honey/20 px-2 py-0.5 text-[0.65rem] uppercase tracking-[0.14em] text-walnut">
                            Popüler
                          </span>
                        )}
                        {item.tags?.map((tag) => (
                          <span
                            key={tag}
                            className="text-[0.65rem] uppercase tracking-[0.14em] text-river"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      {item.description && (
                        <p className="mt-2 max-w-2xl text-sm font-light leading-relaxed text-muted">
                          {item.description}
                        </p>
                      )}
                    </div>
                    <p className="font-medium text-espresso md:pt-1">
                      {formatPrice(item.price)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {menu && items.length === 0 && (
          <p className="mt-12 text-muted">Bu filtreye uygun ürün bulunamadı.</p>
        )}
      </section>

      <Footer />
    </div>
  )
}
