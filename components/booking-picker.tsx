'use client'

import { CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, Clock3 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import { timeSlots } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const DAY_MS = 86_400_000
const monthFormatter = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' })
const dayFormatter = new Intl.DateTimeFormat('en-US', { weekday: 'short' })
const fullDateFormatter = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'long', day: 'numeric' })

function atNoon(year: number, month: number, day: number) {
  return new Date(year, month, day, 12)
}

function mondayOf(date: Date) {
  const result = new Date(date)
  const offset = (result.getDay() + 6) % 7
  result.setDate(result.getDate() - offset)
  return result
}

function isAvailable(date: Date) {
  const day = date.getDay()
  return day !== 0 && day !== 6 && date.getDate() % 5 !== 0
}

export function BookingPicker({ onSelect }: { onSelect?: (value: string) => void }) {
  const [selectedDate, setSelectedDate] = useState(atNoon(2026, 6, 15))
  const [weekStart, setWeekStart] = useState(mondayOf(selectedDate))
  const [time, setTime] = useState('1:00 PM')
  const [monthOpen, setMonthOpen] = useState(false)

  const week = useMemo(() => Array.from({ length: 7 }, (_, index) => new Date(weekStart.getTime() + index * DAY_MS)), [weekStart])
  const monthDays = useMemo(() => {
    const year = selectedDate.getFullYear()
    const month = selectedDate.getMonth()
    const first = atNoon(year, month, 1)
    const leading = (first.getDay() + 6) % 7
    const days = new Date(year, month + 1, 0).getDate()
    return [
      ...Array.from({ length: leading }, () => null),
      ...Array.from({ length: days }, (_, index) => atNoon(year, month, index + 1)),
    ]
  }, [selectedDate])

  function chooseDate(date: Date) {
    setSelectedDate(date)
    setWeekStart(mondayOf(date))
    setMonthOpen(false)
    onSelect?.(`${fullDateFormatter.format(date)} at ${time}`)
  }

  function chooseTime(nextTime: string) {
    setTime(nextTime)
    onSelect?.(`${fullDateFormatter.format(selectedDate)} at ${nextTime}`)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <CalendarDays className="size-4" />
            {monthFormatter.format(selectedDate)}
          </div>
          <Button variant="ghost" size="sm" onClick={() => setMonthOpen((open) => !open)} aria-expanded={monthOpen}>
            {monthOpen ? 'Hide month' : 'See all dates'}
            <ChevronDown data-icon="inline-end" className={cn('transition-transform', monthOpen && 'rotate-180')} />
          </Button>
        </div>

        {monthOpen ? (
          <div className="rounded-xl border bg-muted/30 p-3">
            <div className="mb-2 grid grid-cols-7 text-center text-xs font-medium text-muted-foreground">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => <span key={day}>{day}</span>)}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {monthDays.map((date, index) => date ? (
                <Button
                  key={date.toISOString()}
                  size="icon-sm"
                  variant={date.toDateString() === selectedDate.toDateString() ? 'default' : 'ghost'}
                  disabled={!isAvailable(date)}
                  className="mx-auto rounded-full tabular-nums"
                  onClick={() => chooseDate(date)}
                  aria-label={fullDateFormatter.format(date)}
                >
                  {date.getDate()}
                </Button>
              ) : <span key={`blank-${index}`} />)}
            </div>
          </div>
        ) : (
          <div className="flex items-stretch gap-2">
            <Button variant="outline" size="icon" className="h-auto shrink-0" onClick={() => setWeekStart(new Date(weekStart.getTime() - 7 * DAY_MS))} aria-label="Previous week">
              <ChevronLeft />
            </Button>
            <div className="grid min-w-0 flex-1 grid-cols-4 gap-2 sm:grid-cols-7">
              {week.map((date) => (
                <Button
                  key={date.toISOString()}
                  variant={date.toDateString() === selectedDate.toDateString() ? 'default' : 'outline'}
                  disabled={!isAvailable(date)}
                  className="h-auto min-w-0 flex-col py-3"
                  onClick={() => chooseDate(date)}
                >
                  <span className="text-xs font-normal opacity-70">{dayFormatter.format(date)}</span>
                  <span className="tabular-nums">{date.getDate()}</span>
                </Button>
              ))}
            </div>
            <Button variant="outline" size="icon" className="h-auto shrink-0" onClick={() => setWeekStart(new Date(weekStart.getTime() + 7 * DAY_MS))} aria-label="Next week">
              <ChevronRight />
            </Button>
          </div>
        )}
      </div>

      <div>
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
          <Clock3 className="size-4" />
          Available times
          <span className="font-normal text-muted-foreground">Jamaica time</span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {timeSlots.map((slot, index) => (
            <Button key={slot} variant={time === slot ? 'secondary' : 'outline'} disabled={index === 1} className={cn('tabular-nums', time === slot && 'border-primary')} onClick={() => chooseTime(slot)}>
              {time === slot && <Check data-icon="inline-start" />}
              {slot}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}
