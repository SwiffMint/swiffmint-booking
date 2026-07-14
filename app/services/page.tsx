'use client'

import { Plus } from 'lucide-react'
import { useState } from 'react'
import { AppShell } from '@/components/app-shell'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { formatJmd, services as initial } from '@/lib/mock-data'

export default function Services(){ const [items,setItems]=useState(initial.map(s=>({...s,active:true}))); const [name,setName]=useState('Consultation'); return <AppShell title="Services" description="Shape what clients can book and how long each service takes." action={<Dialog><DialogTrigger render={<Button />}><Plus data-icon="inline-start" />Add service</DialogTrigger><DialogContent><DialogHeader><DialogTitle>Add a service</DialogTitle><DialogDescription>Create a new option for your booking page.</DialogDescription></DialogHeader><FieldGroup><Field><FieldLabel htmlFor="service-name">Service name</FieldLabel><Input id="service-name" value={name} onChange={e=>setName(e.target.value)} /></Field><Field><FieldLabel htmlFor="duration">Duration</FieldLabel><Input id="duration" defaultValue="30 minutes" /></Field><Field><FieldLabel htmlFor="price">Price</FieldLabel><Input id="price" defaultValue="2500" type="number" /></Field></FieldGroup><DialogFooter><DialogClose render={<Button variant="outline" />}>Cancel</DialogClose><DialogClose render={<Button onClick={()=>setItems(v=>[...v,{id:crypto.randomUUID(),name,duration:30,price:2500,description:'A focused session.',active:true}])} />}>Add service</DialogClose></DialogFooter></DialogContent></Dialog>}>{<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{items.map((s,i)=><Card key={s.id} className={!s.active?'opacity-60':''}><CardHeader><div className="flex items-start justify-between gap-4"><div><CardTitle className="font-serif text-xl">{s.name}</CardTitle><CardDescription className="mt-2">{s.description}</CardDescription></div><Switch checked={s.active} onCheckedChange={active=>setItems(v=>v.map((x,n)=>n===i?{...x,active}:x))} aria-label={`${s.name} active`} /></div></CardHeader><CardContent className="flex justify-between text-sm"><span>{s.duration} min</span><span className="font-semibold tabular-nums">{formatJmd(s.price)}</span></CardContent></Card>)}</div>}</AppShell> }
