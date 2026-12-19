import { useEffect } from 'react'
import { LazyMotion, MotionConfig } from 'motion/react'
import { startSmoothScroll } from './lib/scroll'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Cursor } from './components/ui/Cursor'
import { KolamIntro } from './components/intro/KolamIntro'
import { KolamThread } from './components/thread/KolamThread'
import { Hero } from './sections/Hero'
import { Story } from './sections/Story'
import { SignatureDishes } from './sections/SignatureDishes'
import { FilterCoffee } from './sections/FilterCoffee'
import { Experience } from './sections/Experience'
import { WhyUs } from './sections/WhyUs'
import { Gallery } from './sections/Gallery'
import { Visit } from './sections/Visit'

const loadFeatures = () => import('./lib/motion-features').then((mod) => mod.default)

export default function App() {
  useEffect(() => {
    let stop: (() => void) | undefined
    let cancelled = false
    startSmoothScroll().then((dispose) => {
      if (cancelled) dispose()
      else stop = dispose
    })
    return () => {
      cancelled = true
      stop?.()
    }
  }, [])

  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <KolamIntro />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ivory focus:px-5 focus:py-3 focus:text-sm focus:text-forest"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="relative">
          <KolamThread />
          <Hero />
          <Story />
          <SignatureDishes />
          <FilterCoffee />
          <Experience />
          <WhyUs />
          <Gallery />
          <Visit />
        </main>
        <Footer />
        <Cursor />
        <div className="grain-overlay" aria-hidden="true" />
      </MotionConfig>
    </LazyMotion>
  )
}
