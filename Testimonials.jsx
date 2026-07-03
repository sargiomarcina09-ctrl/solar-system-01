import { Menu, Moon, Phone, SunMedium, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { navItems } from '../data/siteData.js';

export default function Navbar({ darkMode, onToggleDark }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'py-3' : 'py-5'}`}>
      <nav className="mx-auto flex w-[min(1180px,calc(100%-24px))] items-center justify-between rounded-lg border border-white/14 bg-navy-950/74 px-4 py-3 text-white shadow-glass backdrop-blur-2xl">
        <a href="#top" className="flex items-center gap-3" aria-label="SuryaGrid Solar home">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-white text-solar-600">
            <SunMedium size={22} aria-hidden="true" />
          </span>
          <span>
            <span className="block text-sm font-semibold leading-none tracking-[0.22em]">SURYAGRID</span>
            <span className="text-xs text-white/62">Premium Solar EPC</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map(([label, href]) => (
            <a key={href} href={href} className="text-sm font-medium text-white/74 transition hover:text-white">
              {label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={onToggleDark}
            className="grid h-10 w-10 place-items-center rounded-lg border border-white/14 text-white/80 transition hover:bg-white/10 hover:text-white"
            aria-label="Toggle dark mode"
            title="Toggle dark mode"
          >
            {darkMode ? <SunMedium size={18} /> : <Moon size={18} />}
          </button>
          <a href="tel:+919876543210" className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-navy-950 transition hover:bg-solar-500 hover:text-white">
            <Phone size={16} aria-hidden="true" />
            Call Now
          </a>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-lg border border-white/14 lg:hidden"
          aria-label="Open menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="mx-auto mt-2 w-[min(1180px,calc(100%-24px))] rounded-lg border border-white/14 bg-navy-950/94 p-4 text-white shadow-glass backdrop-blur-2xl lg:hidden">
          <div className="grid gap-2">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)} className="rounded-md px-3 py-3 text-sm font-medium text-white/78 hover:bg-white/10 hover:text-white">
                {label}
              </a>
            ))}
            <button type="button" onClick={onToggleDark} className="mt-2 inline-flex items-center gap-2 rounded-md border border-white/14 px-3 py-3 text-left text-sm text-white/78">
              {darkMode ? <SunMedium size={17} /> : <Moon size={17} />}
              Appearance
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
