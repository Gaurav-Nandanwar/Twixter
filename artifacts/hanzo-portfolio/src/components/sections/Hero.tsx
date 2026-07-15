import * as React from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

function SplitHeadline({ text }: { text: string }) {
  const words = text.split(" ")
  return (
    <h1 
      className="text-[44px] lg:text-[80px] leading-[1.15em] tracking-[-0.06em] font-normal text-balance max-w-[900px] mx-auto z-10 relative"
      aria-label={text}
    >
      <span className="sr-only">{text}</span>
      {words.map((word, i) => {
        const isItalic = word.toLowerCase().includes("design") || word.toLowerCase().includes("startups")
        return (
          <span key={i} className="inline-block whitespace-nowrap overflow-hidden align-bottom" aria-hidden="true">
            <motion.span
              className={`inline-block mr-[0.25em] ${isItalic ? "font-serif italic text-accent pr-1" : ""}`}
              initial={{ y: "100%", opacity: 0.001 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1 + i * 0.1, duration: 1, ease: [0.44, 0, 0.56, 1] }}
            >
              {word}
            </motion.span>
          </span>
        )
      })}
    </h1>
  )
}

const DecorativeCard = ({ src, initialRotate, x, y, delay }: any) => (
  <motion.div
    initial={{ opacity: 0.001, x: x - 10, y: y - 40, rotate: initialRotate - 10 }}
    animate={{ opacity: 1, x, y, rotate: initialRotate }}
    transition={{ duration: 1, delay, ease: [0.44, 0, 0.56, 1] }}
    className="absolute hidden lg:block w-[180px] h-[240px] rounded-[16px] overflow-hidden elevated-shadow z-0 border-[4px] border-white"
  >
    <img src={src} alt="" className="w-full h-full object-cover" />
  </motion.div>
)

import stridaImg from "@assets/generated_images/project-strida.jpg"
import bravoImg from "@assets/generated_images/project-bravo.jpg"

export function Hero() {
  return (
    <section id="hero" className="relative w-full flex flex-col items-center pt-[180px] pb-[80px] px-4 hero-gradient overflow-hidden">
      
      <DecorativeCard 
        src={stridaImg} 
        initialRotate={-12} 
        x={-350} 
        y={40} 
        delay={0} 
      />
      <DecorativeCard 
        src={bravoImg} 
        initialRotate={6} 
        x={350} 
        y={20} 
        delay={0.1} 
      />

      <div className="text-center flex flex-col items-center max-w-[960px] mx-auto z-10 relative">
        <SplitHeadline text="Design craftsmanship for solid startups." />
        
        <motion.p
          initial={{ opacity: 0.001, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1, ease: [0.44, 0, 0.56, 1] }}
          className="mt-6 text-[16px] leading-[1.5em] text-black/60 max-w-[500px]"
        >
          Senior product design consultancy pushing boundaries since 2011. Partnering with ambitious teams to craft intuitive, unforgettable digital experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0.001, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 1, ease: [0.44, 0, 0.56, 1] }}
          className="mt-10 flex flex-wrap gap-4 justify-center"
        >
          <Button size="lg" withArrow asChild>
            <a href="#pricing">See plans & pricing</a>
          </Button>
          <Button variant="secondary" size="lg" asChild>
            <a href="#work">View our work</a>
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0.001, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1, ease: [0.44, 0, 0.56, 1] }}
        className="w-full max-w-[1000px] mt-[120px] flex flex-col items-center gap-6"
      >
        <p className="text-[12px] font-mono text-black/40 uppercase tracking-widest">Trusted by industry leaders</p>
        <div className="w-full overflow-hidden ticker-mask flex">
          <div className="flex animate-marquee whitespace-nowrap gap-16 opacity-50 grayscale mix-blend-multiply">
            {["Google", "PayPal", "Meta", "Stripe", "Airbnb", "Vercel", "Google", "PayPal", "Meta", "Stripe"].map((logo, i) => (
              <span key={i} className="text-2xl font-bold tracking-tighter text-black/80">{logo}</span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
