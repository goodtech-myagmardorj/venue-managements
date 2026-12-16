// /test хуудасны жишээнүүдийн дундын туслах функцууд.
export const TIME_ZONE = "Asia/Ulaanbaatar"

const DAY_MS = 24 * 60 * 60 * 1000

const dateFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
})

const timeFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: TIME_ZONE,
  hour: "2-digit",
  minute: "2-digit",
})

// Улаанбаатарын цагаар. Жишээ нь "2026-12-17"
export const formatDate = (date: Date) => dateFormat.format(date)

// Улаанбаатарын цагаар. Жишээ нь "18:30"
export const formatTime = (date: Date) => timeFormat.format(date)

// Өнөөдрөөс dayOffset хоногийн дараах тухайн цаг. Жишээ нь at("18:30", 1) бол маргааш 18:30
export function at(time: string, dayOffset = 0) {
  const day = formatDate(new Date(Date.now() + dayOffset * DAY_MS))
  return new Date(`${day}T${time}:00+08:00`)
}
