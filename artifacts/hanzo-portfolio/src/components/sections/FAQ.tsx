import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Minus } from "lucide-react"

const faqs = [
  {
    question: "Why wouldn't I just hire a full-time designer?",
    answer: "Good question! For starters, the annual cost of a full-time senior-level designer now exceeds $100k, plus benefits (and that's if you can find one available). Aside from that, you may not always have enough work to keep them busy at all times, so you're stuck paying for time you aren't able to utilize."
  },
  {
    question: "Is there a limit to how many requests I can have?",
    answer: "Once subscribed, you're able to add as many design requests to your queue as you'd like, and they will be delivered one by one."
  },
  {
    question: "How fast will I receive my designs?",
    answer: "On average, most requests are completed in just two days or less. However, more complex requests can take longer."
  },
  {
    question: "Who will be doing the design work?",
    answer: "You'll work directly with Joris, the founder and lead designer. No juniors, no bait-and-switch. You get senior expertise on every task."
  },
  {
    question: "How do we communicate?",
    answer: "We set up a shared Slack channel for daily communication, and use a Trello board to manage the task queue and feedback."
  },
  {
    question: "What if I don't like the design?",
    answer: "No worries! We'll continue to revise the design until you're 100% satisfied."
  },
  {
    question: "Are there any refunds if I don't like the service?",
    answer: "Due to the high quality nature of the work, there will be no refunds issued."
  }
]

export function FAQ() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0)

  return (
    <section id="faq" className="w-full py-[120px] px-4 md:px-[112px] bg-white flex justify-center">
      <div className="max-w-[800px] w-full flex flex-col gap-12">
        <motion.div
          initial={{ opacity: 0.001, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.44, 0, 0.56, 1] }}
          className="flex flex-col gap-2"
        >
          <h2 className="text-[44px] md:text-[56px] leading-[1.15em] tracking-[-0.04em]">
            FAQ
          </h2>
        </motion.div>

        <div className="flex flex-col w-full border-t border-black/10">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0.001, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: i * 0.1, ease: [0.44, 0, 0.56, 1] }}
                className="border-b border-black/10"
              >
                <button
                  className="w-full py-8 flex items-center justify-between text-left group"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <h3 className="text-[20px] font-medium pr-8 group-hover:text-accent transition-colors">
                    {faq.question}
                  </h3>
                  <div className="w-[20px] h-[20px] flex items-center justify-center flex-shrink-0 text-black/40 group-hover:text-black transition-colors">
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.44, 0, 0.56, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-8 text-[16px] leading-[1.5em] text-black/60 pr-12">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
