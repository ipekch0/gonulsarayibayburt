import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { categories, menuHighlights } from '../data'

export function Menu() {
  const reduce = useReducedMotion()

  return (
    <section id="lezzetler" className="bg-espresso text-foam">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65 }}
          className="max-w-2xl"
        >
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.28em] text-honey">
            Lezzetler
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,3.8rem)] font-semibold leading-[1.05] text-balance">
            Sofrada Bayburt
          </h2>
          <p className="mt-5 text-base font-light leading-relaxed text-mist/90 md:text-lg">
            Kahvaltıdan ana yemeğe, yöreselden tatlıya geniş bir menü. Her
            seçim taze malzemeyle, özenle hazırlanır.
          </p>
        </motion.div>

        <div className="mt-10 flex flex-wrap gap-x-5 gap-y-2 border-y border-white/10 py-4">
          {categories.map((cat) => (
            <span
              key={cat}
              className="text-[0.72rem] uppercase tracking-[0.16em] text-foam/55"
            >
              {cat}
            </span>
          ))}
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {menuHighlights.map((item, i) => (
            <motion.article
              key={item.title}
              initial={reduce ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: i * 0.08 }}
              className="group"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-3">
                <h3 className="font-display text-3xl font-medium tracking-tight md:text-[2rem]">
                  {item.title}
                </h3>
                <span className="text-[0.68rem] uppercase tracking-[0.2em] text-honey">
                  {item.category}
                </span>
              </div>
              <p className="mt-3 max-w-md text-sm font-light leading-relaxed text-mist/85 md:text-[0.95rem]">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-xl font-display text-2xl italic text-honey-soft/90 md:text-3xl">
            Gözleme, tost, wrap, pizza, burger, trileçe, tiramisu ve daha fazlası
            menümüzde sizi bekliyor.
          </p>
          <Link
            to="/menu"
            className="inline-flex w-fit border border-honey/50 px-6 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-honey-soft transition hover:bg-honey hover:text-espresso"
          >
            Tüm Menü
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
