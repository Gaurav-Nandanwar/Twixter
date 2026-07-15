import * as React from "react"
import { cn } from "@/lib/utils"

export function AnnouncementBadge() {
  return (
    <div className="fixed top-[24px] left-1/2 -translate-x-1/2 z-[1] pointer-events-none">
      <div className="inline-flex items-center gap-2 rounded-full bg-white/80 backdrop-blur-md px-[16px] py-[8px] text-[13px] font-mono shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-[rgba(0,0,0,0.05)]">
        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
        Booking Open — 2 Spots Left
      </div>
    </div>
  )
}
