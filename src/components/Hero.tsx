import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { images, site } from '../data'

export function Hero() {
  return (
    <section id="ust" className="relative min-h-[100svh] overflow-hidden">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={images.hero}
          alt="Gönül Sarayı Bayburt — sıcak kahve ve kahvaltı atmosferi"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(28,20,16,0.55)_0%,rgba(28,20,16,0.35)_42%,rgba(28,20,16,0.78)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(201,160,74,0.18),transparent_50%)]" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:px-8 md:pb-20">
        <motion.img
          src="/logo.png"
          alt="Gönül Sarayı logo"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 h-24 w-24 rounded-full shadow-[0_12px_40px_rgba(0,0,0,0.35)] md:h-28 md:w-28"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-4 text-[0.72rem] font-medium uppercase tracking-[0.32em] text-honey-soft"
        >
          {site.tagline}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(3.4rem,12vw,7.5rem)] font-semibold leading-[0.92] tracking-[-0.02em] text-foam"
        >
          Gönül
          <br />
          Sarayı
          <span className="mt-2 block font-display text-[clamp(1.4rem,4vw,2.4rem)] font-normal italic tracking-[0.04em] text-honey-soft/95">
            Bayburt
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-6 max-w-md text-base font-light leading-relaxed text-foam/85 md:text-lg"
        >
          Kahve kokusunu hissettirmeye geldik. Serpme kahvaltıdan tatlıya,
          Çoruh kenarında sıcak bir buluşma.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <Link
            to="/menu"
            className="inline-flex items-center justify-center bg-honey px-7 py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-espresso transition hover:bg-honey-soft"
          >
            Menüyü Keşfet
          </Link>
          <a
            href="#ziyaret"
            className="inline-flex items-center justify-center border border-foam/35 px-7 py-3.5 text-[0.78rem] font-medium uppercase tracking-[0.18em] text-foam transition hover:border-honey hover:text-honey-soft"
          >
            Yol Tarifi
          </a>
        </motion.div>
      </div>

      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-foam/30 p-1.5">
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-honey"
            animate={{ y: [0, 14, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  )
}
