import * as React from "react"
import { motion } from "framer-motion"
import { Tag } from "@/components/ui/tag"

const services = [
  "Product Strategy",
  "UI/UX Design",
  "Prototyping",
  "Design Systems",
  "Web Applications",
  "Mobile Apps",
  "Brand Identity"
]

export function Intro() {
  return (
    <section id="about" className="w-full flex justify-center py-[120px] px-4 md:px-[112px]">
      <div className="max-w-[800px] w-full flex flex-col gap-6">
        <motion.h4 
          initial={{ opacity: 0.001, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.44, 0, 0.56, 1] }}
          className="text-[18px] text-black/50 font-medium"
        >
          Hello!
        </motion.h4>
        
        <motion.p
          initial={{ opacity: 0.001, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.1, ease: [0.44, 0, 0.56, 1] }}
          className="text-[28px] md:text-[40px] leading-[1.3em] font-normal tracking-[-0.02em] text-balance"
        >
          We build <span className="font-serif italic">exceptional</span> products for companies that care about the details. Our approach blends deep strategic thinking with meticulous visual craft.
        </motion.p>

        <motion.div
          initial={{ opacity: 0.001, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2, ease: [0.44, 0, 0.56, 1] }}
          className="flex flex-wrap gap-2 mt-8"
        >
          {services.map((service, i) => (
            <Tag key={i}>{service}</Tag>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
