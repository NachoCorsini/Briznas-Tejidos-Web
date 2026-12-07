import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Manifesto from './components/Manifesto'
import Collection from './components/Collection'
import Lines from './components/Lines'
import CustomWeave from './components/CustomWeave'
import Workshop from './components/Workshop'
import About from './components/About'
import HowToBuy from './components/HowToBuy'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { ScrollProgress } from './components/FloatingUI'
import { initSmoothScroll } from './lib/scroll'

export default function App() {
  useEffect(() => initSmoothScroll(), [])

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Manifesto />
        <Collection />
        <Lines />
        <CustomWeave />
        <About />
        <Workshop />
        <HowToBuy />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
