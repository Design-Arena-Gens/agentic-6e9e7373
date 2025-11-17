import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.section}>
          <h4>Über uns</h4>
          <p>Ihre moderne Web-Lösung für alle Bedürfnisse</p>
        </div>
        <div className={styles.section}>
          <h4>Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/countdown">Countdown</a></li>
            <li><a href="/kontakt">Kontakt</a></li>
          </ul>
        </div>
        <div className={styles.section}>
          <h4>Kontakt</h4>
          <p>Email: info@meinewebsite.de</p>
          <p>Tel: +49 123 456789</p>
        </div>
      </div>
      <div className={styles.copyright}>
        <p>&copy; 2024 MeineWebsite. Alle Rechte vorbehalten.</p>
      </div>
    </footer>
  )
}
