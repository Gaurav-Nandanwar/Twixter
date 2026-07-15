import * as React from "react"
import { cn } from "@/lib/utils"

export interface TagProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Tag({ className, children, ...props }: TagProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-[6px] bg-[rgba(0,0,0,0.05)] px-[12px] py-[4px] text-[13px] font-mono text-primary/80 transition-colors",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
