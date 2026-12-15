import { Moon, Sun } from 'lucide-react';

export default function Navbar({ dark, onToggleTheme, onOpenDownload }) {
  return (
    <header className="navbar-wrap" id="top">
      <nav className="navbar" aria-label="Primary Navigation">
        <a href="#top" className="brand">
          <img src="/assets/sprout_reference.webp" alt="Sprout logo" />
          <span>Sprout</span>
        </a>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#snapshots">App Snapshots</a>
          <a href="#inty">Meet Inty</a>
          <a href="#faq">FAQ</a>
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={dark ? 'Light Mode' : 'Dark Mode'}
          >
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <button
            type="button"
            className="keynote-btn primary sm"
            onClick={onOpenDownload}
          >
            Get Sprout
          </button>
        </div>
      </nav>
    </header>
  );
}
