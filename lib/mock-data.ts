export const services = [
  { id: 'haircut', name: 'Signature haircut', duration: 45, price: 4500, description: 'Consultation, precision cut and finish.' },
  { id: 'locs', name: 'Loc maintenance', duration: 90, price: 8000, description: 'Retwist, palm roll and clean styling.' },
  { id: 'beard', name: 'Beard sculpt', duration: 30, price: 2800, description: 'Shape, line-up and conditioning.' },
]

export const appointments = [
  { time: '9:00 AM', name: 'Andre Campbell', service: 'Signature haircut', status: 'Confirmed' },
  { time: '11:30 AM', name: 'Maya Bennett', service: 'Loc maintenance', status: 'Confirmed' },
  { time: '2:00 PM', name: 'Jordan Reid', service: 'Beard sculpt', status: 'Pending' },
]

export const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
export const timeSlots = ['9:00 AM', '10:00 AM', '11:30 AM', '1:00 PM', '2:30 PM', '4:00 PM']
export const formatJmd = (amount: number) => new Intl.NumberFormat('en-JM', { style: 'currency', currency: 'JMD', maximumFractionDigits: 0 }).format(amount)
