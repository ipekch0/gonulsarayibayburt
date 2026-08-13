import { useState, type FormEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { site } from '../data'

export function Visit() {
  const reduce = useReducedMotion()
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="ziyaret" className="bg-foam">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 md:grid-cols-2 md:gap-16 md:px-8 md:py-32">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.28em] text-river">
            Ziyaret
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,3.6rem)] font-semibold leading-[1.05] text-espresso">
            Bizi bulun
          </h2>
          <p className="mt-5 max-w-md text-base font-light leading-relaxed text-muted">
            Bayburt merkezde, Ayyıldız Caddesi üzerinde. Kahvaltı organizasyonu,
            etkinlik ve rezervasyon için arayın veya yazın.
          </p>

          <dl className="mt-10 space-y-7">
            <div>
              <dt className="text-[0.68rem] uppercase tracking-[0.2em] text-muted">
                Adres
              </dt>
              <dd className="mt-2 font-display text-2xl leading-snug text-espresso">
                {site.address}
              </dd>
            </div>
            <div>
              <dt className="text-[0.68rem] uppercase tracking-[0.2em] text-muted">
                Telefon
              </dt>
              <dd className="mt-2">
                <a
                  href={site.phoneHref}
                  className="font-display text-2xl text-espresso transition hover:text-river"
                >
                  {site.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[0.68rem] uppercase tracking-[0.2em] text-muted">
                E-posta
              </dt>
              <dd className="mt-2">
                <a
                  href={site.emailHref}
                  className="text-base text-espresso transition hover:text-river"
                >
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[0.68rem] uppercase tracking-[0.2em] text-muted">
                Çalışma saatleri
              </dt>
              <dd className="mt-2 text-base text-espresso">{site.hours}</dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex bg-espresso px-6 py-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-foam transition hover:bg-walnut"
            >
              Haritada Aç
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex border border-espresso/20 px-6 py-3.5 text-[0.75rem] font-medium uppercase tracking-[0.18em] text-espresso transition hover:border-river hover:text-river"
            >
              Instagram
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="bg-stone px-6 py-8 md:px-8 md:py-10"
        >
          <h3 className="font-display text-3xl text-espresso">Mesaj bırakın</h3>
          <p className="mt-2 text-sm font-light text-muted">
            Kahvaltı organizasyonu, etkinlik veya önerileriniz için.
          </p>

          {sent ? (
            <p className="mt-10 font-display text-2xl italic text-walnut">
              Teşekkürler — mesajınız alındı. En kısa sürede dönüş yapacağız.
            </p>
          ) : (
            <form onSubmit={onSubmit} className="mt-8 space-y-5">
              <label className="block">
                <span className="text-[0.68rem] uppercase tracking-[0.18em] text-muted">
                  Ad Soyad
                </span>
                <input
                  required
                  name="name"
                  className="mt-2 w-full border-0 border-b border-espresso/20 bg-transparent py-2.5 text-espresso outline-none transition focus:border-honey"
                />
              </label>
              <label className="block">
                <span className="text-[0.68rem] uppercase tracking-[0.18em] text-muted">
                  Telefon
                </span>
                <input
                  required
                  name="phone"
                  type="tel"
                  className="mt-2 w-full border-0 border-b border-espresso/20 bg-transparent py-2.5 text-espresso outline-none transition focus:border-honey"
                />
              </label>
              <label className="block">
                <span className="text-[0.68rem] uppercase tracking-[0.18em] text-muted">
                  Konu
                </span>
                <select
                  name="subject"
                  className="mt-2 w-full border-0 border-b border-espresso/20 bg-transparent py-2.5 text-espresso outline-none transition focus:border-honey"
                  defaultValue="Kahvaltı Organizasyonu"
                >
                  <option>Kahvaltı Organizasyonu</option>
                  <option>Diğer Organizasyonlar</option>
                  <option>Etkinlik</option>
                  <option>İstek & Öneri</option>
                </select>
              </label>
              <label className="block">
                <span className="text-[0.68rem] uppercase tracking-[0.18em] text-muted">
                  Mesaj
                </span>
                <textarea
                  required
                  name="message"
                  rows={4}
                  className="mt-2 w-full resize-none border-0 border-b border-espresso/20 bg-transparent py-2.5 text-espresso outline-none transition focus:border-honey"
                />
              </label>
              <button
                type="submit"
                className="mt-2 w-full bg-honey py-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-espresso transition hover:bg-honey-soft"
              >
                Gönder
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
