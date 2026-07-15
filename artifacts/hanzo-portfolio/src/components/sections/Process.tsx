import * as React from "react"
import { motion } from "framer-motion"

const steps = [
  {
    num: "01",
    title: "Discovery & Strategy",
    desc: "We dive deep into your business goals, user needs, and market landscape to define a clear product direction."
  },
  {
    num: "02",
    title: "Design & Prototyping",
    desc: "Translating strategy into high-fidelity designs and interactive prototypes that look beautiful and feel intuitive."
  },
  {
    num: "03",
    title: "Delivery & Handoff",
    desc: "Seamless handover to engineering with comprehensive design systems, documentation, and ongoing QA support."
  }
]

export function Process() {
  return (
    <section id="process" className="w-full flex flex-col items-center py-[120px] px-4 md:px-[112px] bg-black/[0.02]">
      <div className="max-w-[1200px] w-full flex flex-col gap-16">
        <div className="flex flex-col gap-4 text-center items-center">
          <motion.h4
            initial={{ opacity: 0.001, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.44, 0, 0.56, 1] }}
            className="text-[18px] text-black/50 font-medium"
          >
            Our Process, Explained
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0.001, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.1, ease: [0.44, 0, 0.56, 1] }}
            className="text-[44px] md:text-[56px] leading-[1.15em] tracking-[-0.04em]"
          >
            Here's how it works
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0.001, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 + (i * 0.1), ease: [0.44, 0, 0.56, 1] }}
              className="bg-white rounded-[24px] p-[32px] card-shadow flex flex-col gap-6"
            >
              <div className="text-[32px] font-bold text-black/10 leading-none">
                {step.num}
              </div>
              <div>
                <h3 className="text-[24px] md:text-[32px] font-medium leading-[1.2em] tracking-[-0.02em] mb-4">
                  {step.title}
                </h3>
                <p className="text-[16px] leading-[1.5em] text-black/60 text-balance">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
