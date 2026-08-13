import { motion, useReducedMotion } from 'framer-motion'
import { images } from '../data'

export function Atmosphere() {
  const reduce = useReducedMotion()

  return (
    <section id="mekan" className="relative overflow-hidden bg-stone">
      <div className="mx-auto grid max-w-6xl md:grid-cols-2">
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9 }}
          className="relative min-h-[420px] md:min-h-[640px]"
        >
          <img
            src={images.atmosphere}
            alt="Gönül Sarayı Bayburt mekân atmosferi"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-espresso/25" />
        </motion.div>

        <div className="flex flex-col justify-center px-5 py-16 md:px-12 md:py-20">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.28em] text-river">
              Mekân
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.3rem,4.5vw,3.5rem)] font-semibold leading-[1.05] text-espresso text-balance">
              Çoruh kenarında
              <br />
              sakin bir nefes
            </h2>
            <p className="mt-6 text-base font-light leading-relaxed text-muted md:text-[1.05rem]">
              Geniş, ferah bir atmosfer; dikkatli servis ve düşük gürültü.
              Aileler, dost sohbetleri ve yalnız kahve molaları için aynı
              sıcaklık.
            </p>
            <p className="mt-4 text-base font-light leading-relaxed text-muted md:text-[1.05rem]">
              Duvara asılan notlarla anılar birikir — günün duygusunu yazıp
              bırakabilirsiniz. Üst katta nehir manzarasıyla kahvaltı ayrı bir
              keyif.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-espresso/10 pt-8">
              <div>
                <p className="font-display text-4xl text-espresso">08–24</p>
                <p className="mt-1 text-[0.7rem] uppercase tracking-[0.18em] text-muted">
                  Her gün açık
                </p>
              </div>
              <div>
                <p className="font-display text-4xl text-espresso">4.5</p>
                <p className="mt-1 text-[0.7rem] uppercase tracking-[0.18em] text-muted">
                  Misafir puanı
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-px bg-espresso/10 md:grid-cols-2">
        <div className="relative aspect-[16/10] overflow-hidden bg-espresso md:aspect-[21/9]">
          <img
            src={images.coffee}
            alt="Espresso ve kahve servisi"
            className="h-full w-full object-cover opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent" />
          <p className="absolute bottom-6 left-6 font-display text-2xl text-foam md:text-3xl">
            Kahve & çay ritüeli
          </p>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden bg-espresso md:aspect-[21/9]">
          <img
            src={images.notes}
            alt="Sıcak içecek ve sohbet atmosferi"
            className="h-full w-full object-cover opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent" />
          <p className="absolute bottom-6 left-6 font-display text-2xl text-foam md:text-3xl">
            Anıların duvarı
          </p>
        </div>
      </div>
    </section>
  )
}
