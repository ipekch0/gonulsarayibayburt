import { motion, useReducedMotion } from 'framer-motion'
import { images, site } from '../data'

export function Story() {
  const reduce = useReducedMotion()

  return (
    <section id="hikaye" className="relative overflow-hidden bg-foam grain">
      <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-mist/40 blur-3xl" />
      <div className="absolute -right-16 bottom-10 h-64 w-64 rounded-full bg-honey/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-24 md:grid-cols-12 md:gap-10 md:px-8 md:py-32">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="md:col-span-5"
        >
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.28em] text-river">
            Hikâyemiz
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,3.8rem)] font-semibold leading-[1.05] text-espresso text-balance">
            Kalbinizdeki
            <br />
            lezzet istasyonu
          </h2>
          <p className="mt-6 text-[1.05rem] font-light leading-relaxed text-muted">
            {site.name} {site.city}, lezzetin ve sıcak misafirperverliğin
            buluştuğu bir nokta. Bayburt’un kültür dokusunu sofraya taşıyor;
            geleneksel tatları modern bir dokunuşla sunuyoruz.
          </p>
          <p className="mt-4 text-[1.05rem] font-light leading-relaxed text-muted">
            Serpme kahvaltıdan gözlemeye, kuymaktan künefeye — her tabakta
            gönlünüzde kalmak için varız. Geldiğinizde kendinizi evinizde
            hissedeceksiniz.
          </p>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative md:col-span-7"
        >
          <div className="aspect-[4/3] overflow-hidden md:aspect-[5/4]">
            <img
              src={images.story}
              alt="Gönül Sarayı iç mekân — sıcak ve sakin atmosfer"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-4 flex items-end justify-between gap-4 border-t border-stone pt-4">
            <p className="max-w-xs font-display text-xl italic leading-snug text-walnut md:text-2xl">
              “Kahve kokusunu hissettirmeye geldik.”
            </p>
            <span className="shrink-0 text-[0.7rem] uppercase tracking-[0.2em] text-muted">
              Coffee & Food
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
