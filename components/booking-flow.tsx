'use client'

import Link from 'next/link'
import { CalendarPlus, CheckCircle2, ChevronLeft, ChevronRight, Clock3, CreditCard, LockKeyhole, MapPin } from 'lucide-react'
import { useState } from 'react'
import { BookingPicker } from '@/components/booking-picker'
import { Logo, ThemeToggle } from '@/components/brand'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldDescription, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Textarea } from '@/components/ui/textarea'
import { formatJmd, services } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const labels = ['Choose a service', 'Pick a time', 'Your details', 'Deposit due']
const depositAmount = 2500

export function BookingFlow() {
  const [step, setStep] = useState(0)
  const [service, setService] = useState(services[0])
  const [when, setWhen] = useState('Wed, July 15 at 1:00 PM')

  if (step === 4) {
    return (
      <main className="mesh flex min-h-screen items-center justify-center p-4">
        <Card className="w-full max-w-xl text-center">
          <CardHeader>
            <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-accent"><CheckCircle2 className="size-8" /></div>
            <CardTitle className="mt-4 font-serif text-3xl">You&apos;re booked, Nia.</CardTitle>
            <CardDescription>We sent the details to your email. Cobalt Studio will see you soon.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4 rounded-xl bg-muted p-5 text-left">
              <div><p className="font-semibold">{service.name}</p><p className="mt-1 text-sm text-muted-foreground">{when} · {service.duration} min</p></div>
              <Separator />
              <div className="flex items-center justify-between gap-4 text-sm"><span>Total service price</span><span className="font-semibold tabular-nums">{formatJmd(service.price)}</span></div>
              <div className="flex items-center justify-between gap-4 text-sm"><span className="flex items-center gap-2"><CheckCircle2 className="size-4 text-primary" />Deposit paid</span><span className="font-semibold tabular-nums">{formatJmd(depositAmount)}</span></div>
              <div className="flex items-center justify-between gap-4 text-sm text-muted-foreground"><span>Balance due at appointment</span><span className="tabular-nums">{formatJmd(Math.max(0, service.price - depositAmount))}</span></div>
            </div>
          </CardContent>
          <CardFooter className="flex-col gap-3">
            <div className="flex w-full flex-col gap-2">
              <p className="text-sm font-medium text-muted-foreground">Add to calendar</p>
              <div className="grid w-full grid-cols-3 gap-2"><Button size="sm"><CalendarPlus data-icon="inline-start" />Google</Button><Button size="sm">Outlook</Button><Button size="sm">Apple / other</Button></div>
            </div>
            <Button className="w-full" variant="outline" render={<Link href="/b/manage/demo-token" />} nativeButton={false}>Manage booking</Button>
          </CardFooter>
        </Card>
      </main>
    )
  }

  return (
    <div className="min-h-screen">
      <header className="flex h-16 items-center justify-between border-b px-4 md:px-8"><Logo /><ThemeToggle /></header>
      <main className="mx-auto grid max-w-6xl gap-8 px-4 py-8 md:px-8 lg:grid-cols-[1fr_340px]">
        <section>
          <div className="mb-8">
            <div className="mb-3 flex justify-between text-sm"><span>Step {step + 1} of 4</span><span className="text-muted-foreground">{labels[step]}</span></div>
            <Progress value={(step + 1) * 25} />
          </div>

          {step === 0 && (
            <div>
              <h1 className="font-serif text-4xl font-semibold">What can we do for you?</h1>
              <p className="mt-2 text-muted-foreground">Choose one service at Cobalt Studio.</p>
              <div className="mt-8 flex flex-col gap-3">
                {services.map((item) => (
                  <button key={item.id} onClick={() => setService(item)} className={cn('flex min-h-28 items-center justify-between rounded-xl border bg-card p-5 text-left transition-all hover:-translate-y-0.5 hover:shadow-lg', service.id === item.id && 'border-primary ring-2 ring-primary/20')}>
                    <div><p className="font-semibold">{item.name}</p><p className="mt-1 text-sm text-muted-foreground">{item.description}</p><p className="mt-3 text-sm tabular-nums">{item.duration} min</p></div>
                    <p className="font-semibold tabular-nums">{formatJmd(item.price)}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div><h1 className="font-serif text-4xl font-semibold">Choose your moment.</h1><p className="mt-2 text-muted-foreground">Times shown in Jamaica time.</p><Card className="mt-8"><CardContent><BookingPicker onSelect={setWhen} /></CardContent></Card></div>
          )}

          {step === 2 && (
            <div>
              <h1 className="font-serif text-4xl font-semibold">Almost yours.</h1>
              <p className="mt-2 text-muted-foreground">Where should we send your confirmation?</p>
              <Card className="mt-8"><CardContent><FieldGroup><Field><FieldLabel htmlFor="name">Full name</FieldLabel><Input id="name" defaultValue="Nia Morgan" /></Field><Field><FieldLabel htmlFor="email">Email</FieldLabel><Input id="email" type="email" placeholder="nia@example.com" /></Field><Field><FieldLabel htmlFor="phone">WhatsApp or phone</FieldLabel><Input id="phone" type="tel" placeholder="+1 876 555 0100" /></Field><Field><FieldLabel htmlFor="notes">Anything we should know?</FieldLabel><Textarea id="notes" placeholder="Optional notes for Cobalt Studio" /></Field></FieldGroup></CardContent></Card>
            </div>
          )}

          {step === 3 && (
            <div>
              <Badge variant="secondary"><CreditCard />Secure mock checkout</Badge>
              <h1 className="mt-4 font-serif text-4xl font-semibold">Deposit due.</h1>
              <p className="mt-2 text-muted-foreground">Pay {formatJmd(depositAmount)} now to hold your appointment.</p>
              <Card className="mt-8">
                <CardHeader><CardTitle className="font-serif">Card payment</CardTitle><CardDescription>This is a visual preview. No charge will be made.</CardDescription></CardHeader>
                <CardContent>
                  <FieldGroup>
                    <Field><FieldLabel htmlFor="card-number">Card number</FieldLabel><Input id="card-number" inputMode="numeric" autoComplete="cc-number" placeholder="4242 4242 4242 4242" /><FieldDescription>Use any mock card details.</FieldDescription></Field>
                    <div className="grid grid-cols-2 gap-4"><Field><FieldLabel htmlFor="expiry">Expiry</FieldLabel><Input id="expiry" inputMode="numeric" autoComplete="cc-exp" placeholder="MM / YY" /></Field><Field><FieldLabel htmlFor="cvc">CVC</FieldLabel><Input id="cvc" inputMode="numeric" autoComplete="cc-csc" placeholder="123" /></Field></div>
                  </FieldGroup>
                </CardContent>
                <CardFooter className="flex-col gap-3"><Button className="w-full" size="lg" onClick={() => setStep(4)}><LockKeyhole data-icon="inline-start" />Pay deposit &amp; confirm booking</Button><p className="text-center text-xs text-muted-foreground">Your payment details are encrypted and securely handled.</p></CardFooter>
              </Card>
            </div>
          )}

          {step < 3 && (
            <div className="mt-8 flex justify-between">
              <Button variant="ghost" onClick={() => setStep((current) => Math.max(0, current - 1))} disabled={step === 0}><ChevronLeft data-icon="inline-start" />Back</Button>
              <Button onClick={() => setStep((current) => current + 1)}>Continue<ChevronRight data-icon="inline-end" /></Button>
            </div>
          )}
          {step === 3 && <Button variant="ghost" className="mt-5" onClick={() => setStep(2)}><ChevronLeft data-icon="inline-start" />Back to your details</Button>}
        </section>

        <aside>
          <Card className="sticky top-8 overflow-hidden">
            <div className="h-2 bg-primary" />
            <CardHeader><Badge className="w-fit" variant="secondary">Your booking</Badge><CardTitle className="font-serif text-2xl">Cobalt Studio</CardTitle><CardDescription>Thoughtful beauty, Kingston pace.</CardDescription></CardHeader>
            <CardContent className="flex flex-col gap-4 text-sm"><div className="flex gap-3"><Clock3 className="size-4 shrink-0 text-primary" /><span>{service.name}<br /><span className="text-muted-foreground">{service.duration} min</span></span></div><div className="flex gap-3"><MapPin className="size-4 shrink-0 text-primary" /><span>New Kingston, Jamaica</span></div><div className="rounded-lg bg-muted p-4"><div className="flex justify-between"><span>Service total</span><strong className="tabular-nums">{formatJmd(service.price)}</strong></div><div className="mt-2 flex justify-between text-muted-foreground"><span>Deposit due now</span><span className="tabular-nums">{formatJmd(depositAmount)}</span></div></div></CardContent>
          </Card>
        </aside>
      </main>
    </div>
  )
}
