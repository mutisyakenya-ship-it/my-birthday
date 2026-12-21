
import { useEffect, useState } from 'react'
import './BirthdayCountdown.css'

const BIRTHDAY_START = new Date('2026-12-23T21:00:00.000Z')
const BIRTHDAY_END = new Date('2026-12-24T21:00:00.000Z')

type TimeLeft = {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function getTimeLeft(): TimeLeft {
  const difference = Math.max(0, BIRTHDAY_START.getTime() - Date.now())

  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  }
}

export function BirthdayCountdownTimer() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft)
  const [isBirthday, setIsBirthday] = useState(
  Date.now() >= BIRTHDAY_START.getTime() &&
    Date.now() < BIRTHDAY_END.getTime(),
)

  useEffect(() => {
    const interval = window.setInterval(() => {
  const now = Date.now()

  setTimeLeft(getTimeLeft())
  setIsBirthday(
    now >= BIRTHDAY_START.getTime() &&
      now < BIRTHDAY_END.getTime(),
  )
}, 1000)

    return () => window.clearInterval(interval)
  }, [])

  const units = [
    { label: 'DAYS', value: timeLeft.days },
    { label: 'HOURS', value: timeLeft.hours },
    { label: 'MINUTES', value: timeLeft.minutes },
    { label: 'SECONDS', value: timeLeft.seconds },
  ]

 return (
  <>
    {isBirthday ? (
      <div className="birthday-celebration">
        <h1>HAPPY BIRTHDAY, CHIEF!</h1>
        <p>Today is all about you.</p>
      </div>
    ) : (
      <div className="birthday-hero__countdown">
        {units.map((unit) => (
          <div className="birthday-hero__countdown-unit" key={unit.label}>
            <strong>{String(unit.value).padStart(2, '0')}</strong>
            <span>{unit.label}</span>
          </div>
        ))}
      </div>
    )}
  </>
)
}

function BirthdayCountdown() {
  const eventTitle = "Ambrose's Birthday Celebration"
  const eventDetails =
    'A special day, a little celebration, and unforgettable memories. Join us!'
  const eventLocation = 'Location to be announced'

  const formatGoogleDate = (date: Date) =>
    date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

  const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(eventTitle)}&dates=${formatGoogleDate(BIRTHDAY_START)}/${formatGoogleDate(BIRTHDAY_END)}&details=${encodeURIComponent(eventDetails)}&location=${encodeURIComponent(eventLocation)}`

  const outlookUrl = `https://outlook.live.com/calendar/0/deeplink/compose?subject=${encodeURIComponent(eventTitle)}&startdt=${encodeURIComponent(BIRTHDAY_START.toISOString())}&enddt=${encodeURIComponent(BIRTHDAY_END.toISOString())}&body=${encodeURIComponent(eventDetails)}&location=${encodeURIComponent(eventLocation)}&allday=true`

  const downloadCalendar = () => {
    const now = new Date()
    const timestamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Birthday Celebration//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      'UID:ambrose-birthday-2026@birthday.local',
      `DTSTAMP:${timestamp}`,
      'DTSTART;VALUE=DATE:20261224',
      'DTEND;VALUE=DATE:20261225',
      `SUMMARY:${eventTitle}`,
      `DESCRIPTION:${eventDetails}`,
      `LOCATION:${eventLocation}`,
      'BEGIN:VALARM',
      'TRIGGER:-P1D',
      'ACTION:DISPLAY',
      'DESCRIPTION:Tomorrow is Ambrose’s birthday!',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n')

    const blob = new Blob([icsContent], {
      type: 'text/calendar;charset=utf-8',
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = 'ambrose-birthday-2026.ics'
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }

  return (
    <section className="birthday-countdown" id="countdown">
      <div className="birthday-countdown__container">
        <div className="birthday-countdown__event">
          <div className="birthday-countdown__event-info">
            <span>THE SPECIAL DATE</span>
            <h3>December 24, 2026</h3>
            <p>All day · East Africa Time</p>
            <BirthdayCountdownTimer/>
          </div>

          <div className="birthday-countdown__calendar">
            <p>Save the date. Be part of the celebration.</p>

            <div className="birthday-countdown__buttons">
              <a href={googleCalendarUrl} target="_blank" rel="noopener noreferrer">
                Google Calendar
              </a>

              <button type="button" onClick={downloadCalendar}>
                Apple / Other Calendars
              </button>

              <a href={outlookUrl} target="_blank" rel="noopener noreferrer">
                Outlook
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BirthdayCountdown
