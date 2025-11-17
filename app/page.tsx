import Link from 'next/link'
import styles from './page.module.css'

export default function Home() {
  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <h1 className={styles.title}>Willkommen auf unserer Website</h1>
        <p className={styles.description}>
          Entdecken Sie unsere großartigen Funktionen und Angebote
        </p>
        <div className={styles.buttons}>
          <Link href="/countdown" className={styles.button}>
            Zum Countdown
          </Link>
          <Link href="/kontakt" className={styles.buttonSecondary}>
            Kontaktieren Sie uns
          </Link>
        </div>
      </section>

      <section className={styles.features}>
        <div className={styles.feature}>
          <h3>⏰ Countdown Timer</h3>
          <p>Verfolgen Sie wichtige Ereignisse mit unserem Countdown</p>
        </div>
        <div className={styles.feature}>
          <h3>📧 Kontaktformular</h3>
          <p>Erreichen Sie uns einfach über unser Kontaktformular</p>
        </div>
        <div className={styles.feature}>
          <h3>🚀 Modernes Design</h3>
          <p>Genießen Sie eine moderne und benutzerfreundliche Oberfläche</p>
        </div>
      </section>
    </div>
  )
}
