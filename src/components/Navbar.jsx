import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { label: 'How it works', href: '#how' },
    { label: 'Opportunity', href: '#opportunity' },
    { label: 'Roadmap', href: '#roadmap' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-slate-900/50 border-b border-[#1C2433]">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 text-[#E6EDF6] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-400 focus:ring-offset-slate-900 rounded-md">
          <div className="h-6 w-6 rounded-sm bg-gradient-to-br from-cyan-400/80 to-violet-500/70 shadow-[0_0_20px_-6px_rgba(143,255,252,0.5)]" />
          <span className="text-sm font-semibold tracking-wider uppercase">Xendaya</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[#A1AEBD] hover:text-[#E6EDF6] transition-colors text-sm"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#signup"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-slate-900 bg-gradient-to-r from-cyan-400 via-teal-400 to-violet-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            Get updates
          </a>
        </div>

        <button
          className="md:hidden inline-flex items-center justify-center h-9 w-9 rounded-md text-[#E6EDF6] focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-900"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-[#1C2433] bg-[#0F1422]">
          <div className="px-4 py-3 space-y-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block text-[#A1AEBD] hover:text-[#E6EDF6] text-sm"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#signup"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-slate-900 bg-gradient-to-r from-cyan-400 via-teal-400 to-violet-500"
              onClick={() => setOpen(false)}
            >
              Get updates
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
