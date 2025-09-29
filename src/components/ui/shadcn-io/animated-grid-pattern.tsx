"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils" // if you don't have cn, replace with clsx or remove

interface AnimatedGridPatternProps {
  className?: string
  numSquares?: number
  maxOpacity?: number
  duration?: number
  repeatDelay?: number
}

export function AnimatedGridPattern({
  className,
  numSquares = 30,
  maxOpacity = 0.1,
  duration = 3,
  repeatDelay = 1,
}: AnimatedGridPatternProps) {
  return (
    <div
      className={cn(
        "absolute inset-0 flex items-center justify-center overflow-hidden",
        className
      )}
    >
      <svg
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        {Array.from({ length: numSquares }).map((_, i) => {
          const delay = (i * 0.15) % duration
          return (
            <motion.rect
              key={i}
              x={(i % 10) * 200}
              y={Math.floor(i / 10) * 200}
              width="200"
              height="200"
              fill="white"
              stroke="white"
              strokeWidth="0.5"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, maxOpacity, 0] }}
              transition={{
                duration,
                repeat: Infinity,
                delay,
                repeatDelay,
                ease: "easeInOut",
              }}
            />
          )
        })}
      </svg>
    </div>
  )
}
