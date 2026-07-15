'use client'

import Link from 'next/link'
import { ArrowLeft, CheckCircle2, Link2, Mail, ShieldCheck } from 'lucide-react'
import { FormEvent, useState } from 'react'
import { Logo } from '@/components/brand'
import { Button } from '@/components/ui/button'
import { Field, FieldDescription, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'

type RecoveryMode = 'forgot' | 'reset'

export function PasswordRecoveryPage({ mode }: { mode: RecoveryMode }) {
  const [complete, setComplete] = useState(false)
  const isForgot = mode === 'forgot'

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setComplete(true)
  }

  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <section className="flex flex-col px-5 py-6 md:px-12 lg:px-16">
        <Logo />
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-16">
          {complete ? (
            <div className="flex flex-col items-start gap-5">
              <div className="flex size-14 items-center justify-center rounded-full bg-accent"><CheckCircle2 className="size-7" /></div>
              <div className="flex flex-col gap-3">
                <p className="text-sm font-semibold uppercase tracking-[.18em] text-primary">{isForgot ? 'Email sent' : 'Password updated'}</p>
                <h1 className="text-balance font-serif text-4xl font-semibold">{isForgot ? 'Check your email.' : 'Your new password is ready.'}</h1>
                <p className="text-pretty text-muted-foreground">{isForgot ? 'We sent a link to reset your password. It may take a minute to arrive.' : 'Your password has been reset successfully. You can now sign in to your workspace.'}</p>
              </div>
              <Button render={<Link href="/login" />} nativeButton={false}><ArrowLeft data-icon="inline-start" />Back to sign in</Button>
            </div>
          ) : (
            <>
              <p className="text-sm font-semibold uppercase tracking-[.18em] text-primary">Secure your workspace</p>
              <h1 className="mt-3 text-balance font-serif text-4xl font-semibold">{isForgot ? 'Reset your password.' : 'Choose a new password.'}</h1>
              <p className="mt-3 text-pretty text-muted-foreground">{isForgot ? 'Enter the email linked to your SwiffMint account and we’ll send you a reset link.' : 'Create a strong password you have not used for this account before.'}</p>
              <form className="mt-8" onSubmit={submit}>
                <FieldGroup>
                  {isForgot ? (
                    <Field><FieldLabel htmlFor="recovery-email">Email address</FieldLabel><Input id="recovery-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></Field>
                  ) : (
                    <>
                      <Field><FieldLabel htmlFor="new-password">New password</FieldLabel><Input id="new-password" name="password" type="password" autoComplete="new-password" minLength={8} required /><FieldDescription>Use at least 8 characters.</FieldDescription></Field>
                      <Field><FieldLabel htmlFor="confirm-password">Confirm password</FieldLabel><Input id="confirm-password" name="confirmPassword" type="password" autoComplete="new-password" minLength={8} required /></Field>
                    </>
                  )}
                  <Button type="submit" size="lg">{isForgot ? 'Send reset link' : 'Reset password'}</Button>
                </FieldGroup>
              </form>
              <Button className="mt-5 w-fit" variant="link" render={<Link href="/login" />} nativeButton={false}><ArrowLeft data-icon="inline-start" />Back to sign in</Button>
            </>
          )}
        </div>
      </section>

      <aside className="mesh hidden p-8 lg:flex">
        <div className="glass flex w-full flex-col justify-between rounded-3xl p-10">
          <div className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">{isForgot ? <Mail /> : <ShieldCheck />}</div>
          <div>
            <blockquote className="text-balance font-serif text-4xl leading-tight">A small reset, then your whole schedule is back within reach.</blockquote>
            <div className="mt-8 flex items-center gap-3 text-sm"><Link2 className="size-4 text-primary" /><span>Secure account recovery, the SwiffMint way.</span></div>
          </div>
        </div>
      </aside>
    </main>
  )
}
