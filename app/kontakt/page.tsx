'use client'

import { useState } from 'react'
import styles from './kontakt.module.css'

export default function Kontakt() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    betreff: '',
    nachricht: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', betreff: '', nachricht: '' })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Kontaktieren Sie uns</h1>
        <p className={styles.subtitle}>
          Wir freuen uns auf Ihre Nachricht und melden uns schnellstmöglich bei Ihnen
        </p>

        <div className={styles.wrapper}>
          <div className={styles.formSection}>
            {submitted ? (
              <div className={styles.successMessage}>
                <div className={styles.checkmark}>✓</div>
                <h2>Vielen Dank!</h2>
                <p>Ihre Nachricht wurde erfolgreich gesendet.</p>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                  <label htmlFor="name">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Ihr vollständiger Name"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email">E-Mail *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="ihre.email@beispiel.de"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="betreff">Betreff *</label>
                  <input
                    type="text"
                    id="betreff"
                    name="betreff"
                    value={formData.betreff}
                    onChange={handleChange}
                    required
                    placeholder="Worum geht es?"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="nachricht">Nachricht *</label>
                  <textarea
                    id="nachricht"
                    name="nachricht"
                    value={formData.nachricht}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder="Ihre Nachricht an uns..."
                  />
                </div>

                <button type="submit" className={styles.submitButton}>
                  Nachricht senden
                </button>
              </form>
            )}
          </div>

          <div className={styles.infoSection}>
            <div className={styles.infoCard}>
              <div className={styles.icon}>📍</div>
              <h3>Adresse</h3>
              <p>Musterstraße 123<br />12345 Berlin<br />Deutschland</p>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.icon}>📧</div>
              <h3>E-Mail</h3>
              <p>info@meinewebsite.de<br />support@meinewebsite.de</p>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.icon}>📞</div>
              <h3>Telefon</h3>
              <p>+49 123 456789<br />Mo-Fr: 9:00 - 18:00 Uhr</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
