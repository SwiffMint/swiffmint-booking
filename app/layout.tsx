import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Fraunces, Manrope } from 'next/font/google'
import { TooltipProvider } from '@/components/ui/tooltip'
import './globals.css'

const sans = Manrope({ subsets: ['latin'], variable: '--font-manrope' })
const serif = Fraunces({ subsets: ['latin'], variable: '--font-fraunces' })
export const metadata: Metadata = { title: { default: 'SwiffMint — Book beautifully', template: '%s | SwiffMint' }, description: 'Simple online bookings for independent Jamaican service businesses.' }
export const viewport: Viewport = { colorScheme: 'light dark', themeColor: [{ media: '(prefers-color-scheme: light)', color: '#fbf6ea' }, { media: '(prefers-color-scheme: dark)', color: '#101827' }], width: 'device-width', initialScale: 1 }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" className={`bg-background ${sans.variable} ${serif.variable}`} suppressHydrationWarning><body className="min-h-screen antialiased"><TooltipProvider>{children}</TooltipProvider>{process.env.NODE_ENV === 'production' && <Analytics />}</body></html> }
