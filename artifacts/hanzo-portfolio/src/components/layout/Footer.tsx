import * as React from "react"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="w-full bg-[#d9d9d9] py-[40px] px-4 md:px-[112px]">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-[14px] text-black/60">
          © Hanzo Studio {new Date().getFullYear()}
        </p>
        
        <div className="flex items-center gap-2">
          <Button variant="social" asChild>
            <a href="#" aria-label="LinkedIn">LinkedIn</a>
          </Button>
          <Button variant="social" asChild>
            <a href="#" aria-label="X (Twitter)">X</a>
          </Button>
          <Button variant="social" asChild>
            <a href="#" aria-label="Instagram">Instagram</a>
          </Button>
        </div>
      </div>
    </footer>
  )
}
