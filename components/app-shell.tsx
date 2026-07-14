'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CalendarDays, Clock3, LayoutDashboard, Menu, Settings, Sparkles } from 'lucide-react'
import { Logo, ThemeToggle } from '@/components/brand'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'

const links = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/services', label: 'Services', icon: Sparkles },
  { href: '/availability', label: 'Availability', icon: Clock3 },
  { href: '/settings', label: 'Settings', icon: Settings },
]
function Nav() { const path = usePathname(); return <nav className="flex flex-col gap-1" aria-label="Workspace">{links.map(({href,label,icon:Icon}) => <Button key={href} variant={path === href ? 'secondary' : 'ghost'} className="justify-start" render={<Link href={href} />} nativeButton={false}><Icon data-icon="inline-start" />{label}</Button>)}</nav> }
export function AppShell({ children, title, description, action }: { children: React.ReactNode; title: string; description?: string; action?: React.ReactNode }) {
  return <div className="min-h-screen bg-muted/30"><aside className="fixed inset-y-0 left-0 hidden w-64 border-r bg-background p-5 lg:flex lg:flex-col"><Logo /><div className="mt-10"><Nav /></div><div className="mt-auto rounded-xl border bg-card p-4 text-sm"><p className="font-medium">Cobalt Studio</p><p className="text-muted-foreground">Kingston, Jamaica</p></div></aside><main className="lg:pl-64"><header className="flex h-16 items-center justify-between border-b bg-background px-4 md:px-8"><div className="lg:hidden"><Sheet><SheetTrigger render={<Button variant="ghost" size="icon" />}><Menu /><span className="sr-only">Open navigation</span></SheetTrigger><SheetContent side="left"><SheetHeader><SheetTitle><Logo /></SheetTitle><SheetDescription>Manage your booking workspace.</SheetDescription></SheetHeader><div className="px-4"><Nav /></div></SheetContent></Sheet></div><div className="hidden lg:block" /><div className="flex items-center gap-2"><Button variant="outline" render={<Link href="/b/cobalt-studio" />} nativeButton={false}><CalendarDays data-icon="inline-start" />View booking page</Button><ThemeToggle /></div></header><div className="mx-auto max-w-7xl p-4 md:p-8"><div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">Cobalt Studio</p><h1 className="font-serif text-3xl font-semibold tracking-tight md:text-4xl">{title}</h1>{description && <p className="mt-2 max-w-2xl text-muted-foreground">{description}</p>}</div>{action}</div>{children}</div></main></div>
}
