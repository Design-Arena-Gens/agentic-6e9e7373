import Link from 'next/link'
import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          MeineWebsite
        </Link>
        <nav className={styles.nav}>
          <Link href="/">Home</Link>
          <Link href="/countdown">Countdown</Link>
          <Link href="/kontakt">Kontakt</Link>
        </nav>
      </div>
    </header>
  )
}
