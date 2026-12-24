import { useEffect, useState } from 'react';
import Wordmark from './Wordmark';

const navigationItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Work', id: 'work' },
  { label: 'Contact', id: 'contact' },
];

function SiteHeader() {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme');
    const initialTheme = savedTheme === 'dark' || savedTheme === 'light'
      ? savedTheme
      : window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
    setTheme(initialTheme);

    const site = document.querySelector('.site');
    site?.classList.toggle('theme-dark', initialTheme === 'dark');
    document.documentElement.dataset.theme = initialTheme;

    const sections = navigationItems
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0.05, 0.25, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  function toggleTheme() {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    window.localStorage.setItem('portfolio-theme', nextTheme);
    document.querySelector('.site')?.classList.toggle('theme-dark', nextTheme === 'dark');
    document.documentElement.dataset.theme = nextTheme;
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <Wordmark href="#home" />
      <nav id="primary-navigation" className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Primary navigation">
        {navigationItems.map((item) => (
          <a
            className={`nav-link${activeSection === item.id ? ' active' : ''}`}
            href={`#${item.id}`}
            aria-current={activeSection === item.id ? 'page' : undefined}
            key={item.id}
            onClick={closeMenu}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <div className="header-controls">
        <span className="header-availability">
          <span className="availability-dot" aria-hidden="true" />
          Available worldwide
        </span>
        <button
          className="theme-toggle"
          type="button"
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          aria-pressed={theme === 'dark'}
          onClick={toggleTheme}
        >
          {theme === 'light' ? 'Dark' : 'Light'}
        </button>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={`${menuOpen ? 'Close' : 'Open'} navigation`}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true">{menuOpen ? 'Close' : 'Menu'}</span>
        </button>
      </div>
    </header>
  );
}

export default SiteHeader;
