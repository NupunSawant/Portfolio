"use client"

import * as React from "react"
import {
  motion,
  useMotionValue,
  AnimatePresence,
  type HTMLMotionProps,
} from "framer-motion"
import { cn } from "@/lib/utils"

// ---------------- Context ----------------
type CursorContextType = {
  cursorPos: { x: number; y: number }
  isActive: boolean
  containerRef: React.RefObject<HTMLDivElement | null>
  cursorRef: React.RefObject<HTMLDivElement | null>
  hovered: boolean
  label: string | null
  clicked: boolean
  hoverTarget: DOMRect | null
  gameMode: boolean
  toggleGameMode: () => void
  hideCustom: boolean
  setHideCustom: React.Dispatch<React.SetStateAction<boolean>>
}

const CursorContext = React.createContext<CursorContextType | undefined>(
  undefined
)

const useCursor = (): CursorContextType => {
  const context = React.useContext(CursorContext)
  if (!context) throw new Error("useCursor must be used within a CursorProvider")
  return context
}

// ---------------- Provider ----------------
type CursorProviderProps = React.ComponentProps<"div"> & {
  children: React.ReactNode
}

function CursorProvider({ ref, children, ...props }: CursorProviderProps) {
  const [cursorPos, setCursorPos] = React.useState({ x: 0, y: 0 })
  const [isActive, setIsActive] = React.useState(false)
  const [hovered, setHovered] = React.useState(false)
  const [label, setLabel] = React.useState<string | null>(null)
  const [clicked, setClicked] = React.useState(false)
  const [hoverTarget, setHoverTarget] = React.useState<DOMRect | null>(null)
  const [gameMode, setGameMode] = React.useState(false)
  const [hideCustom, setHideCustom] = React.useState(false)

  const containerRef = React.useRef<HTMLDivElement>(null)
  const cursorRef = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => containerRef.current as HTMLDivElement)

  const toggleGameMode = () => setGameMode((prev) => !prev)

  React.useEffect(() => {
    if (!containerRef.current) return
    const parent = containerRef.current.parentElement
    if (!parent) return

    if (getComputedStyle(parent).position === "static") {
      parent.style.position = "relative"
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = parent.getBoundingClientRect()
      setCursorPos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
      setIsActive(true)
    }
    const handleMouseLeave = () => {
      setIsActive(false)
      setLabel(null)
    }
    const handleClick = () => {
      setClicked(true)
      setTimeout(() => setClicked(false), 300)
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "g") toggleGameMode()
    }

    const clickables = document.querySelectorAll(
      "a, button, input, textarea, select, [role='button'], .cursor-hover"
    )

    const addHover = (e: Event) => {
      const target = e.currentTarget as HTMLElement
      setHovered(true)
      setLabel(target.getAttribute("data-cursor"))
      setHoverTarget(target.getBoundingClientRect())
    }
    const removeHover = () => {
      setHovered(false)
      setLabel(null)
      setHoverTarget(null)
    }

    parent.addEventListener("mousemove", handleMouseMove)
    parent.addEventListener("mouseleave", handleMouseLeave)
    parent.addEventListener("click", handleClick)
    window.addEventListener("keydown", handleKeyDown)

    clickables.forEach((el) => {
      el.addEventListener("mouseenter", addHover)
      el.addEventListener("mouseleave", removeHover)
    })

    return () => {
      parent.removeEventListener("mousemove", handleMouseMove)
      parent.removeEventListener("mouseleave", handleMouseLeave)
      parent.removeEventListener("click", handleClick)
      window.removeEventListener("keydown", handleKeyDown)
      clickables.forEach((el) => {
        el.removeEventListener("mouseenter", addHover)
        el.removeEventListener("mouseleave", removeHover)
      })
    }
  }, [])

  return (
    <CursorContext.Provider
      value={{
        cursorPos,
        isActive,
        containerRef,
        cursorRef,
        hovered,
        label,
        clicked,
        hoverTarget,
        gameMode,
        toggleGameMode,
        hideCustom,
        setHideCustom,
      }}
    >
      <div
        ref={containerRef}
        data-slot="cursor-provider"
        className={hideCustom ? "cursor-auto" : "cursor-none"}
        {...props}
      >
        {children}
      </div>
    </CursorContext.Provider>
  )
}

// ---------------- Cursor Follow ----------------
type CursorFollowProps = HTMLMotionProps<"div">

function CursorFollow({
  ref,
  className,
  style,
  ...props
}: CursorFollowProps) {
  const {
    cursorPos,
    isActive,
    cursorRef,
    hovered,
    label,
    clicked,
    gameMode,
    hideCustom,
    setHideCustom,
  } = useCursor()
  const cursorFollowRef = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => cursorFollowRef.current as HTMLDivElement)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  // Smooth follow
  React.useEffect(() => {
    x.set(cursorPos.x)
    y.set(cursorPos.y)
  }, [cursorPos, x, y])

  // Detect hover over elements with [data-hide-custom-cursor]
  React.useEffect(() => {
    const checkHover = (e: MouseEvent) => {
      const el = e.target as HTMLElement
      if (el.closest("[data-hide-custom-cursor]")) {
        setHideCustom(true)
      } else {
        setHideCustom(false)
      }
    }
    window.addEventListener("mousemove", checkHover)
    return () => window.removeEventListener("mousemove", checkHover)
  }, [setHideCustom])

  return (
    <AnimatePresence>
      {isActive && !hideCustom && (
        <motion.div
          ref={cursorFollowRef}
          data-slot="cursor-follow"
          className={cn(
            "pointer-events-none z-[9999] absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center",
            className
          )}
          style={{ top: y, left: x, ...style }}
          transition={{ duration: 0.03, ease: "linear" }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: hovered ? 1.1 : 1,
            rotate: hovered ? -18 : -15,
            opacity: 1,
          }}
          exit={{ scale: 0, opacity: 0 }}
          {...props}
        >
          {/* Arrow Cursor */}
          <div className="relative origin-top-left">
            <div className="absolute w-0 h-0 border-t-[16px] border-t-transparent border-l-[24px] border-l-black border-b-[16px] border-b-transparent" />
            <div className="relative w-0 h-0 border-t-[14px] border-t-transparent border-l-[22px] border-l-white border-b-[14px] border-b-transparent drop-shadow-[0_0_10px_rgba(255,215,0,0.8)]" />
          </div>

          {/* Ripple on click */}
          {clicked && (
            <motion.div
              className="absolute w-8 h-8 border-2 border-yellow-400 rounded-full"
              initial={{ scale: 0.5, opacity: 0.6 }}
              animate={{ scale: 2, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          )}

          {/* Sparks only in Game Mode */}
          {gameMode &&
            clicked &&
            Array.from({ length: 8 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-yellow-400 rounded-full"
                initial={{ x: 0, y: 0, opacity: 1 }}
                animate={{
                  x: Math.cos((i / 8) * 2 * Math.PI) * 25,
                  y: Math.sin((i / 8) * 2 * Math.PI) * 25,
                  opacity: 0,
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            ))}

          {/* Tooltip */}
          {label && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              transition={{ duration: 0.15 }}
              className="mt-2 px-2 py-1 rounded bg-white text-[10px] text-black shadow-lg whitespace-nowrap"
            >
              {label} {gameMode ? "🎮" : ""}
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ---------------- Exports ----------------
export {
  CursorProvider,
  CursorFollow,
  useCursor,
  type CursorContextType,
  type CursorProviderProps,
  type CursorFollowProps,
}
