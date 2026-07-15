import * as React from "react"
import { motion } from "framer-motion"
import bioPortrait from "@assets/generated_images/bio-portrait.jpg"

const timeline = [
  {
    role: "Founder & Design Director",
    company: "Hanzo Co.",
    dates: "2011 — Present"
  },
  {
    role: "Senior Product Designer",
    company: "Google",
    dates: "2018 — 2021"
  },
  {
    role: "Product Designer",
    company: "Meta",
    dates: "2015 — 2018"
  },
  {
    role: "UI Designer",
    company: "PayPal",
    dates: "2012 — 2015"
  }
]

export function Bio() {
  return (
    <section id="experience" className="w-full py-[120px] px-4 md:px-[112px] relative overflow-hidden">
      {/* 225deg white → #d9d9d9 gradient background mapping */}
      <div className="absolute inset-0 bg-gradient-to-bl from-white to-[#d9d9d9] z-0" />
      
      <div className="max-w-[1200px] w-full mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <motion.div
          initial={{ opacity: 0.001, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.44, 0, 0.56, 1] }}
          className="flex flex-col gap-8"
        >
          <div className="flex flex-col gap-2">
            <h4 className="text-[18px] text-black/50 font-medium">Joris van Dijk</h4>
            <h2 className="text-[44px] md:text-[56px] leading-[1.15em] tracking-[-0.04em]">
              Pushing boundaries since 2011
            </h2>
          </div>
          
          <p className="font-serif italic text-[24px] md:text-[32px] text-black/80 leading-[1.3em]">
            "Design isn't just about making things look pretty. It's about solving complex business problems with elegant, user-centric solutions."
          </p>

          <div className="flex flex-col mt-8 border-t border-black/10">
            {timeline.map((item, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between py-6 border-b border-black/10 gap-2">
                <div>
                  <h3 className="text-[20px] font-medium">{item.role}</h3>
                  <p className="text-[16px] text-black/60">{item.company}</p>
                </div>
                <div className="text-[14px] font-mono text-black/40">
                  {item.dates}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0.001, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.44, 0, 0.56, 1] }}
          className="w-full max-w-[500px] mx-auto lg:ml-auto"
        >
          <div className="w-full aspect-[4/5] rounded-[24px] overflow-hidden card-shadow bg-white p-4">
            <div className="w-full h-full rounded-[16px] overflow-hidden bg-black/5">
              <img 
                src={bioPortrait} 
                alt="Joris van Dijk" 
                className="w-full h-full object-cover grayscale mix-blend-multiply"
              />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
