import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenManager: () => void;
}

const NAV_LINKS = [
  { label: 'Studio', href: '#index' },
  { label: 'Vault', href: '#vault' },
  { label: 'Crew', href: '#crew' },
  { label: 'Projects', href: '#projects' },
  { label: 'Roadmap', href: '#roadmap' },
];

export function Header({ onOpenManager }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-canvas/90 backdrop-blur-md border-b border-line">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-lg font-extrabold tracking-tight text-ink whitespace-nowrap shrink-0"
        >
          AKA ALEX
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-muted"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 hover:text-ink transition-colors duration-150 whitespace-nowrap shrink-0 border-b border-transparent hover:border-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenManager}
            className="hidden sm:inline-flex items-center justify-center h-10 px-5 rounded-lg bg-accent text-accent-ink text-sm font-semibold hover:opacity-90 transition-opacity duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Studio Manager
          </button>
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center h-11 w-11 rounded-lg border border-line text-ink hover:bg-surface transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-line bg-canvas px-5 py-5">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-base font-medium text-ink border-b border-line/60 hover:text-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenManager();
              }}
              className="mt-4 inline-flex items-center justify-center h-11 px-5 rounded-lg bg-accent text-accent-ink text-sm font-semibold cursor-pointer"
            >
              Studio Manager
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
