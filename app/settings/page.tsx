'use client'

import { AppShell } from '@/components/app-shell'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldDescription, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const notice=[{label:'Same day',value:'0'},{label:'12 hours',value:'12'},{label:'24 hours',value:'24'},{label:'48 hours',value:'48'}]
export default function Settings(){ return <AppShell title="Settings" description="Keep your public details and booking rules up to date."><div className="grid max-w-4xl gap-6"><Card><CardHeader><CardTitle className="font-serif text-2xl">Business profile</CardTitle><CardDescription>Shown to clients on your booking page.</CardDescription></CardHeader><CardContent><FieldGroup><Field><FieldLabel htmlFor="business">Business name</FieldLabel><Input id="business" defaultValue="Cobalt Studio" /></Field><div className="grid gap-5 md:grid-cols-2"><Field><FieldLabel htmlFor="area">Area</FieldLabel><Input id="area" defaultValue="Kingston 6, Jamaica" /></Field><Field><FieldLabel htmlFor="phone">WhatsApp</FieldLabel><Input id="phone" defaultValue="+1 876 555 0142" /></Field></div></FieldGroup></CardContent><CardFooter><Button>Save profile</Button></CardFooter></Card><Card><CardHeader><CardTitle className="font-serif text-2xl">Booking rules</CardTitle><CardDescription>Give yourself enough time to prepare.</CardDescription></CardHeader><CardContent><Field><FieldLabel>Minimum notice</FieldLabel><Select items={notice} defaultValue="24"><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectGroup>{notice.map(n=><SelectItem key={n.value} value={n.value}>{n.label}</SelectItem>)}</SelectGroup></SelectContent></Select><FieldDescription>Same-day bookings can fill sudden openings, but may give you less time to prepare or travel.</FieldDescription></Field></CardContent><CardFooter><Button>Save booking rules</Button></CardFooter></Card></div></AppShell> }
