"use client"

import { useState } from "react"
import Link from "next/link"
import { Mail, Menu, Phone } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { contactInfo } from "@/lib/data"

interface MobileMenuProps {
  title?: string
  links: {
    href: string
    label: string
  }[]
  className?: string
}

export function MobileMenu({
  title = "Menu",
  links,
  className,
}: MobileMenuProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className={cn("relative z-50", className)}>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <button
            className="menu-button"
            aria-label="Open menu"
          >
            <Menu size={19} strokeWidth={1.75} /> Menu
          </button>
        </SheetTrigger>
        <SheetContent side="right" className="w-[90%] overflow-y-auto pb-6 sm:w-[350px]">
          <SheetHeader>
            <SheetTitle className="text-left font-roboto text-lg tracking-tight">
              {title}
            </SheetTitle>
            <SheetDescription className="sr-only">Site navigation and contact information for JP Home Services.</SheetDescription>
          </SheetHeader>

          <nav className="flex flex-col gap-5 px-2">
            {/* Navigation links */}
            <div className="flex flex-col gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-[0.938rem] font-medium text-foreground transition-colors hover:bg-black/[0.03]"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Divider */}
            <div className="h-px bg-black/[0.06]" />

            {/* Contact info */}
            <div className="flex flex-col gap-4 px-3">
              <a
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-3 text-sm text-muted-foreground"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/[0.06] text-primary">
                  <Mail className="h-4 w-4" />
                </div>
                <span className="min-w-0">{contactInfo.email}</span>
              </a>
              <a
                href={contactInfo.phoneHref}
                className="flex items-center gap-3 text-sm text-muted-foreground"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/[0.06] text-primary">
                  <Phone className="h-4 w-4" />
                </div>
                <span className="min-w-0">{contactInfo.phone}</span>
              </a>
            </div>

            <a className="btn-pill" href="/#quote-form" onClick={() => setOpen(false)}>Request a Quote</a>
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  )
}
