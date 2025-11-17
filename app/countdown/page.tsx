'use client'

import { useState, useEffect } from 'react'
import styles from './countdown.module.css'

export default function Countdown() {
  const targetDate = new Date('2025-12-31T23:59:59').getTime()

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime()
      const difference = targetDate - now

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(timer)
  }, [targetDate])

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Countdown bis Neujahr 2026</h1>
        <p className={styles.subtitle}>Nur noch...</p>

        <div className={styles.countdown}>
          <div className={styles.timeBox}>
            <div className={styles.number}>{timeLeft.days}</div>
            <div className={styles.label}>Tage</div>
          </div>
          <div className={styles.separator}>:</div>
          <div className={styles.timeBox}>
            <div className={styles.number}>{timeLeft.hours}</div>
            <div className={styles.label}>Stunden</div>
          </div>
          <div className={styles.separator}>:</div>
          <div className={styles.timeBox}>
            <div className={styles.number}>{timeLeft.minutes}</div>
            <div className={styles.label}>Minuten</div>
          </div>
          <div className={styles.separator}>:</div>
          <div className={styles.timeBox}>
            <div className={styles.number}>{timeLeft.seconds}</div>
            <div className={styles.label}>Sekunden</div>
          </div>
        </div>

        <p className={styles.message}>Wir freuen uns auf das neue Jahr!</p>
      </div>
    </div>
  )
}
