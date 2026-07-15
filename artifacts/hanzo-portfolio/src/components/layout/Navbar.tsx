import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <>
      <nav className="sticky top-0 z-[10] w-full flex justify-center pt-[80px] pb-4 px-4 pointer-events-none">
        <motion.div
          initial={{ opacity: 0.001, y: -48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1, ease: [0.44, 0, 0.56, 1] }}
          className="pointer-events-auto flex items-center justify-between w-full max-w-[839px] bg-white/70 backdrop-blur-xl rounded-[24px] px-2 py-2 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.1)] border border-[rgba(255,255,255,0.5)]"
        >
          <a href="#" className="flex items-center pl-4 font-bold text-xl tracking-tighter">
            HANZO
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-[16px] font-medium text-black/60 hover:text-black transition-colors duration-300 rounded-[12px] hover:bg-black/5"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex">
            <Button size="sm" asChild>
              <a href="#pricing">Choose your plan</a>
            </Button>
          </div>

          <button 
            className="md:hidden p-2 rounded-full bg-black/5"
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </motion.div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[50]"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-[300px] bg-[#d9d9d9] z-[51] shadow-2xl p-6 flex flex-col"
            >
              <div className="flex justify-end mb-8">
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-full bg-black/5"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-2xl font-medium tracking-tight py-2 border-b border-black/10"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <div className="mt-auto">
                <Button className="w-full" size="lg" asChild>
                  <a href="#pricing" onClick={() => setIsOpen(false)}>Choose your plan</a>
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
