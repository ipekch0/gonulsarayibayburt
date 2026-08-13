import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Story } from '../components/Story'
import { Menu } from '../components/Menu'
import { Atmosphere } from '../components/Atmosphere'
import { Visit } from '../components/Visit'
import { Footer } from '../components/Footer'

export function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Story />
        <Menu />
        <Atmosphere />
        <Visit />
      </main>
      <Footer />
    </>
  )
}
