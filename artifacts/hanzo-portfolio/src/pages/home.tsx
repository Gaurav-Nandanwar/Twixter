import React from "react"
import { AnnouncementBadge } from "@/components/layout/AnnouncementBadge"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Hero } from "@/components/sections/Hero"
import { Intro } from "@/components/sections/Intro"
import { Process } from "@/components/sections/Process"
import { Testimonials } from "@/components/sections/Testimonials"
import { Work } from "@/components/sections/Work"
import { Bio } from "@/components/sections/Bio"
import { Pricing } from "@/components/sections/Pricing"
import { FAQ } from "@/components/sections/FAQ"
import { CTA } from "@/components/sections/CTA"
import noisePng from "@assets/generated_images/noise.png"

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh] w-full bg-background selection:bg-accent selection:text-black">
      <div className="noise-overlay" style={{ backgroundImage: `url(${noisePng})` }} />
      <AnnouncementBadge />
      <Navbar />
      
      <main className="flex-1 w-full flex flex-col">
        <Hero />
        <Intro />
        <Process />
        <Testimonials />
        <Work />
        <Bio />
        <Pricing />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </div>
  )
}
