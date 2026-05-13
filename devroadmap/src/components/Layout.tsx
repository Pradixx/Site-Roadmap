import { Link, Outlet } from 'react-router-dom';
import { useTheme } from '@/hooks/useTheme';
import ThemeToggle from './ThemeToggle';
import styles from './Layout.module.css';

export default function Layout() {
  const { theme, toggle } = useTheme();

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link to="/" className={styles.logo}>
            dev<span>roadmap</span>
          </Link>
          <ThemeToggle theme={theme} onToggle={toggle} />
        </div>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
