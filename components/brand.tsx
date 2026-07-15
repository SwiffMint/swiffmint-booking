'use client'

import Link from 'next/link'
import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

export function Logo({ compact = false }: { compact?: boolean }) {
  return <Link href="/" className="inline-flex items-center gap-2 font-semibold tracking-tight"><span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground"><span aria-hidden="true" className="font-sans font-bold">S</span></span>{!compact && <span className="font-serif text-xl">SwiffMint</span>}</Link>
}

export function ThemeToggle() {
  const [dark, setDark] = useState(false)
  useEffect(() => setDark(document.documentElement.classList.contains('dark')), [])
  function toggle() { const next = !dark; setDark(next); document.documentElement.classList.toggle('dark', next); document.documentElement.classList.toggle('light', !next) }
  return <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle color theme">{dark ? <Sun /> : <Moon />}</Button>
}

export function PublicHeader() {
  return <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl"><div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8"><Logo /><nav className="hidden items-center gap-7 text-sm md:flex" aria-label="Primary"><Link href="#features">Features</Link><Link href="/b/cobalt-studio">Demo booking</Link><Link href="/login">Sign in</Link></nav><div className="flex items-center gap-2"><ThemeToggle /><Button render={<Link href="/signup" />} nativeButton={false}>Start free</Button></div></div></header>
}
