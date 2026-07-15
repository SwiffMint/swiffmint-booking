'use client'

import { Plus } from 'lucide-react'
import { useState } from 'react'
import { AppShell } from '@/components/app-shell'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { formatJmd, services as initial } from '@/lib/mock-data'

export default function Services() {
  const [items, setItems] = useState(initial.map((service) => ({ ...service, active: true })))
  const [name, setName] = useState('Consultation')
  const [depositRequired, setDepositRequired] = useState(false)
  const [depositType, setDepositType] = useState('fixed')

  return (
    <AppShell
      title="Services"
      description="Shape what clients can book and how long each service takes."
      action={
        <Dialog>
          <DialogTrigger render={<Button />}><Plus data-icon="inline-start" />Add service</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add a service</DialogTitle>
              <DialogDescription>Create a new option for your booking page.</DialogDescription>
            </DialogHeader>
            <FieldGroup>
              <Field><FieldLabel htmlFor="service-name">Service name</FieldLabel><Input id="service-name" value={name} onChange={(event) => setName(event.target.value)} /></Field>
              <Field><FieldLabel htmlFor="duration">Duration</FieldLabel><Input id="duration" defaultValue="30 minutes" /></Field>
              <Field><FieldLabel htmlFor="price">Price</FieldLabel><Input id="price" defaultValue="2500" type="number" /></Field>
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldLabel htmlFor="deposit-required">Require a deposit</FieldLabel>
                  <FieldDescription>Collect part of the service price when a client books.</FieldDescription>
                </FieldContent>
                <Switch id="deposit-required" checked={depositRequired} onCheckedChange={setDepositRequired} />
              </Field>
              {depositRequired && (
                <Field>
                  <FieldLabel htmlFor="deposit-amount">Deposit amount</FieldLabel>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <ToggleGroup value={[depositType]} onValueChange={(value) => value[0] && setDepositType(value[0])} variant="outline" size="sm" aria-label="Deposit type">
                      <ToggleGroupItem value="fixed">Fixed amount</ToggleGroupItem>
                      <ToggleGroupItem value="percentage">Percentage</ToggleGroupItem>
                    </ToggleGroup>
                    <Input id="deposit-amount" type="number" min="0" defaultValue={depositType === 'fixed' ? '2500' : '25'} aria-label={depositType === 'fixed' ? 'Deposit amount in Jamaican dollars' : 'Deposit percentage'} />
                  </div>
                  <FieldDescription>{depositType === 'fixed' ? 'Amount in JMD.' : 'Percentage of the service total.'}</FieldDescription>
                </Field>
              )}
            </FieldGroup>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
              <DialogClose render={<Button onClick={() => setItems((current) => [...current, { id: crypto.randomUUID(), name, duration: 30, price: 2500, description: 'A focused session.', active: true }])} />}>Add service</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      }
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {items.map((service, index) => (
          <Card key={service.id} className={!service.active ? 'opacity-60' : ''}>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div><CardTitle className="font-serif text-xl">{service.name}</CardTitle><CardDescription className="mt-2">{service.description}</CardDescription></div>
                <Switch checked={service.active} onCheckedChange={(active) => setItems((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, active } : item))} aria-label={`${service.name} active`} />
              </div>
            </CardHeader>
            <CardContent className="flex justify-between text-sm"><span>{service.duration} min</span><span className="font-semibold tabular-nums">{formatJmd(service.price)}</span></CardContent>
          </Card>
        ))}
      </div>
    </AppShell>
  )
}
