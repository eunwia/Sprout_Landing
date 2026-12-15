import { Download, Moon, Sun } from 'lucide-react';

export default function Navbar({ dark, onToggleTheme, onOpenDownload }) {
  return (
    <div className="navbar-wrap" id="top">
      <nav className="navbar" aria-label="Primary Navigation">
        <a href="#top" className="brand">
          <img src="/assets/sprout_reference.webp" alt="Sprout logo" />
          <span>Sprout</span>
        </a>

        <div className="nav-links">
          <a href="#features">Why Sprout</a>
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
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button
            type="button"
            className="chunky-btn primary sm"
            onClick={onOpenDownload}
          >
            <Download size={16} />
            <span>Download</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
