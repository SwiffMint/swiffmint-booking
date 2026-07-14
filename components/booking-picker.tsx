'use client'

import { CalendarDays, Check, Clock3 } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { timeSlots } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const dates = [{ day: 'Tue', date: '14' },{ day: 'Wed', date: '15' },{ day: 'Thu', date: '16' },{ day: 'Fri', date: '17' }]
export function BookingPicker({ onSelect }: { onSelect?: (value: string) => void }) { const [date,setDate]=useState(1); const [time,setTime]=useState('1:00 PM'); return <div className="flex flex-col gap-6"><div><div className="mb-3 flex items-center gap-2 text-sm font-semibold"><CalendarDays className="size-4" />July 2026</div><div className="grid grid-cols-4 gap-2">{dates.map((d,i)=><Button key={d.date} variant={date===i?'default':'outline'} className="h-auto flex-col py-3" onClick={()=>setDate(i)}><span className="text-xs font-normal opacity-70">{d.day}</span><span className="tabular-nums">{d.date}</span></Button>)}</div></div><div><div className="mb-3 flex items-center gap-2 text-sm font-semibold"><Clock3 className="size-4" />Available times <span className="font-normal text-muted-foreground">EST</span></div><div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{timeSlots.map((t,i)=><Button key={t} variant={time===t?'secondary':'outline'} disabled={i===1} className={cn('tabular-nums',time===t&&'border-primary')} onClick={()=>{setTime(t);onSelect?.(`${dates[date].day}, July ${dates[date].date} at ${t}`)}}>{time===t&&<Check data-icon="inline-start" />}{t}</Button>)}</div></div></div> }
