"use client"

import { useEffect, useRef } from "react"

export default function AnimateOnScroll({
  children,
  as: Tag = "div",
  stagger = false,
  ...props
}: React.HTMLAttributes<HTMLElement> & {
  as?: "div" | "dl"
  stagger?: boolean
}) {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const root = ref.current
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (!root || reduced.matches || !("IntersectionObserver" in window)) return

    const observer = new IntersectionObserver(entries => {
      let delay = 0
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        if (!(target instanceof HTMLElement) || reduced.matches || target.matches(":focus-within, :target")) continue
        target.style.setProperty("--enter-delay", `${delay}ms`)
        target.classList.add("scroll-enter")
        delay += 80
      }
    })

    // Leave content already on screen alone when hydration finishes.
    const targets = stagger ? Array.from(root.children) : [root]
    for (const target of targets) {
      if (target.getBoundingClientRect().top >= window.innerHeight) observer.observe(target)
    }
    return () => observer.disconnect()
  }, [stagger])

  return <Tag ref={(node: HTMLElement | null) => { ref.current = node }} {...props}>{children}</Tag>
}
