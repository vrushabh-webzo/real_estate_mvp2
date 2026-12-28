import { byId } from './properties'

// Sample visits that repeat weekly. day: 0 is Sunday, 6 is Saturday. Times are minutes after midnight.
const visits = [
  ['parquet-flat', 6, 660, 750],
  ['brick-panel', 6, 780, 870],
  ['plant-loft', 6, 900, 960],
  ['cedar-cube', 0, 720, 840],
  ['porch-farmhouse', 0, 870, 960],
]

export const clock = (m) => new Date(2000, 0, 1, 0, m).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).replace(':00', '').replace('AM', 'am').replace('PM', 'pm')

/** The next date for each visit, soonest first. A visit that has already started today moves to next week. */
export function upcoming(now = new Date()) {
  return visits
    .map(([id, day, from, to]) => {
      const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() + ((day - now.getDay() + 7) % 7), 0, from)
      if (start <= now) start.setDate(start.getDate() + 7)
      const slots = []
      for (let m = from; m < to; m += 30) slots.push(clock(m))
      return { home: byId(id), start, slots, hours: `${clock(from)} to ${clock(to)}`, date: start.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) }
    })
    .sort((a, b) => a.start - b.start)
}
