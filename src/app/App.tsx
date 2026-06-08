import { lazy, Suspense } from 'react'
import Navbar from '@/components/Navbar'
import Hero from '@/sections/Hero'

const Capabilities = lazy(() => import('@/sections/Capabilities'))
const WhatWeBuild = lazy(() => import('@/sections/WhatWeBuild'))
const Tailored = lazy(() => import('@/sections/Tailored'))
const Differentiators = lazy(() => import('@/sections/Differentiators'))
const Systems = lazy(() => import('@/sections/Systems'))
const Standard = lazy(() => import('@/sections/Standard'))
const Pricing = lazy(() => import('@/sections/Pricing'))
const SelectedWork = lazy(() => import('@/sections/SelectedWork'))
const InteractiveLab = lazy(() => import('@/sections/InteractiveLab'))
const Faq = lazy(() => import('@/sections/Faq'))
const Contact = lazy(() => import('@/sections/Contact'))
const Footer = lazy(() => import('@/components/Footer'))
const Privacy = lazy(() => import('@/pages/Privacy'))

export default function App() {
  // Lightweight path routing (no router lib): /privacy renders the legal page.
  const path = window.location.pathname.replace(/\/+$/, '')
  if (path === '/privacy') {
    return (
      <Suspense fallback={<div className="min-h-dvh bg-black" />}>
        <Privacy />
      </Suspense>
    )
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={<div className="min-h-dvh bg-black" />}>
          <Capabilities />
          <WhatWeBuild />
          <Tailored />
          <Differentiators />
          <Systems />
          <Standard />
          <Pricing />
          <SelectedWork />
          <InteractiveLab />
          <Faq />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  )
}
