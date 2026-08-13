import { site } from '../data'

export function Footer() {
  return (
    <footer className="bg-espresso text-foam">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-end md:justify-between md:px-8 md:py-16">
        <div>
          <div className="flex items-center gap-4">
            <img
              src="/logo.png"
              alt="Gönül Sarayı"
              className="h-16 w-16 rounded-full md:h-[4.5rem] md:w-[4.5rem]"
            />
            <div>
              <p className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
                {site.name}
              </p>
              <p className="mt-2 text-[0.72rem] uppercase tracking-[0.28em] text-honey">
                {site.city} · {site.tagline}
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm font-light leading-relaxed text-mist/75">
            Serpme kahvaltıdan yemeklere, kahvelerden tatlılara — gönlünüzde
            kalmak için varız.
          </p>
        </div>

        <div className="flex flex-col gap-3 text-sm text-mist/80 md:items-end">
          <a href={site.phoneHref} className="transition hover:text-honey-soft">
            {site.phone}
          </a>
          <a
            href={site.instagram}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-honey-soft"
          >
            @gonulsarayibayburt
          </a>
          <p className="text-mist/50">{site.hours}</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-[0.7rem] text-mist/45 md:flex-row md:items-center md:justify-between md:px-8">
          <p>© {new Date().getFullYear()} Gönül Sarayı Bayburt</p>
          <p>Zahit Mah. Ayyıldız Cad. 24/C</p>
        </div>
      </div>
    </footer>
  )
}
