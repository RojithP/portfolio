import { useState } from 'react';
import { Menu, Moon, Sun, Terminal, X } from 'lucide-react';
import { profile } from '../data/portfolioData';
import type { Theme } from '../types/portfolio';

interface NavLink {
  label: string;
  href: string;
}

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

const navLinks: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-900/10 bg-slate-50/80 backdrop-blur-md dark:border-white/10 dark:bg-[#0b0d14]/80">
      <div className="mx-auto flex h-[68px] w-full max-w-[1120px] items-center justify-between px-6">
        <a href="#top" className="inline-flex items-center gap-2.5 font-bold tracking-tight" aria-label="Home">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-[9px] bg-indigo-600/10 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
            <Terminal size={18} />
          </span>
          <span>{profile.handle}</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.93rem] font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-gray-400 dark:hover:text-gray-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            className="btn-3d-icon"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a href="#contact" className="btn-3d-primary-sm hidden md:inline-flex">
            Let&apos;s Talk
          </a>

          <button
            type="button"
            className="btn-3d-icon md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-900/10 bg-white py-4 md:hidden dark:border-white/10 dark:bg-[#121622]">
          <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-3 px-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-1 py-2 font-medium text-slate-600 dark:text-gray-400"
                onClick={handleNavClick}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="btn-3d-primary"
              onClick={handleNavClick}
            >
              Let&apos;s Talk
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
