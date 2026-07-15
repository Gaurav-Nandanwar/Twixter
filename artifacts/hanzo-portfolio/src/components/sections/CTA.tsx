import * as React from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export function CTA() {
  return (
    <section id="cta" className="w-full flex justify-center py-[180px] px-4 bg-[#111] text-white relative overflow-hidden">
      {/* Vignette fade top */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent pointer-events-none z-0 h-[30%]" />
      
      <motion.div
        initial={{ opacity: 0.001, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.44, 0, 0.56, 1] }}
        className="max-w-[800px] w-full flex flex-col items-center text-center gap-8 relative z-10"
      >
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-[16px] py-[8px] text-[13px] font-mono border border-white/10">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          2 spots available for next month
        </div>

        <h1 className="text-[56px] md:text-[80px] leading-[1.15em] tracking-[-0.06em] font-normal text-balance">
          Let's build something <span className="font-serif italic text-accent pr-2">unforgettable</span>
        </h1>

        <p className="text-[18px] text-white/60 max-w-[500px]">
          Ready to elevate your product? Book a quick discovery call to see if we're a good fit.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-6 mt-4">
          <Button 
            size="lg" 
            className="bg-white text-black hover:bg-white/90 button-shadow min-w-[200px]" 
            withArrow 
            asChild
          >
            <a href="#">Book Intro Call</a>
          </Button>
          
          <a href="mailto:joris@hanzo.com" className="text-[16px] text-white/60 hover:text-white transition-colors border-b border-white/20 hover:border-white pb-1">
            or email us directly
          </a>
        </div>
      </motion.div>
    </section>
  )
}
