import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const monthlyFeatures = [
  "One request at a time",
  "Average 48 hour delivery",
  "Unlimited revisions",
  "Strategic design partner",
  "Pause or cancel anytime",
  "Direct Slack communication"
]

const customFeatures = [
  "Multiple concurrent requests",
  "Dedicated design team",
  "Custom delivery timeline",
  "Priority support SLA",
  "In-person workshops",
  "Full design system handover"
]

export function Pricing() {
  const [isMonthly, setIsMonthly] = React.useState(true)

  return (
    <section id="pricing" className="w-full flex flex-col items-center py-[120px] px-4 md:px-[112px] bg-black/[0.02]">
      <div className="max-w-[1000px] w-full flex flex-col items-center gap-12">
        <motion.div
          initial={{ opacity: 0.001, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.44, 0, 0.56, 1] }}
          className="text-center flex flex-col items-center gap-4"
        >
          <h4 className="text-[18px] text-black/50 font-medium">Pricing</h4>
          <h2 className="text-[44px] md:text-[56px] leading-[1.15em] tracking-[-0.04em]">
            Fixed Price, Zero Limits
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0.001, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.1, ease: [0.44, 0, 0.56, 1] }}
          className="w-full max-w-[512px] bg-white rounded-[40px] p-8 md:p-12 elevated-shadow flex flex-col gap-8 relative"
        >
          {/* Toggle */}
          <div className="flex p-1 bg-black/5 rounded-full relative w-full mb-4">
            <motion.div 
              className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-full shadow-sm"
              animate={{ x: isMonthly ? 0 : "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
            <button 
              className={`flex-1 py-3 text-[14px] font-medium z-10 transition-colors ${isMonthly ? "text-black" : "text-black/50"}`}
              onClick={() => setIsMonthly(true)}
            >
              Monthly
            </button>
            <button 
              className={`flex-1 py-3 text-[14px] font-medium z-10 transition-colors ${!isMonthly ? "text-black" : "text-black/50"}`}
              onClick={() => setIsMonthly(false)}
            >
              Custom
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={isMonthly ? "monthly" : "custom"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col gap-8"
            >
              <div>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-[44px] md:text-[56px] font-bold tracking-tight leading-none">
                    {isMonthly ? "$7,500" : "Let's talk"}
                  </span>
                  {isMonthly && <span className="text-black/50 font-medium">/mo</span>}
                </div>
                {isMonthly && (
                  <div className="inline-flex items-center gap-2 rounded-[6px] bg-[rgba(0,0,0,0.05)] px-[10px] py-[4px] text-[12px] font-mono text-primary/80">
                    <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                    2 spots available
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-4">
                {(isMonthly ? monthlyFeatures : customFeatures).map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-black/5 flex items-center justify-center text-black flex-shrink-0">
                      <Check className="w-3 h-3" />
                    </div>
                    <span className="text-[16px] text-black/80">{feature}</span>
                  </div>
                ))}
              </div>

              <Button className="w-full py-6 text-[18px]" size="lg" withArrow asChild>
                <a href={isMonthly ? "#cta" : "mailto:joris@hanzo.com"}>
                  {isMonthly ? "Get Started" : "Contact Us"}
                </a>
              </Button>
            </motion.div>
          </AnimatePresence>

        </motion.div>

        {/* Benefits Grid */}
        <motion.div
          initial={{ opacity: 0.001, y: 128 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.44, 0, 0.56, 1] }}
          className="w-full mt-16 grid grid-cols-1 md:grid-cols-2 gap-[60px]"
        >
          <div className="flex flex-col gap-4">
            <h3 className="text-[24px] font-medium">Why a subscription?</h3>
            <p className="text-black/60 leading-[1.5em]">
              Hiring a senior designer is expensive and slow. Freelancers are unpredictable. Agencies are slow and require massive upfront commitments. Our model gives you senior-level execution exactly when you need it.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-[24px] font-medium">What if I don't have enough work?</h3>
            <p className="text-black/60 leading-[1.5em]">
              You can pause your subscription at any time. Billing cycles are based on 31 day periods. If you use our service for 10 days and pause, you'll have 21 days remaining to use anytime in the future.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
