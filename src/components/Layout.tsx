import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useRouter } from '../lib/router';
import { CursorEffects } from './CursorEffects';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Layout({ children }: { children: ReactNode }) {
  const { path, navigate } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [path]);

  // Close mobile menu when tapping/clicking outside header, pressing Escape, or resizing to desktop
  useEffect(() => {
    if (!mobileOpen) return;

    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };

    const handleResize = () => {
      if (window.innerWidth >= 640) setMobileOpen(false);
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside, { passive: true });
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileOpen]);

  const isActive = (to: string) => {
    if (to === '/') return path === '/';
    return path === to || path.startsWith(`${to}/`);
  };

  const handleNav = (to: string) => {
    setMobileOpen(false);
    navigate(to);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a] text-[#fafafa] relative">
      <CursorEffects />
      {/* Sticky Header */}
      <header
        ref={headerRef}
        className="sticky top-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-[#2e2e2e]"
      >
        <div className="max-w-5xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/');
            }}
            className="font-mono text-sm sm:text-base font-semibold tracking-tight text-[#fafafa] hover:text-[#00ff2b] transition-colors"
          >
            {PROFILE.brandTag}
          </a>

          {/* Desktop Nav */}
          <nav className="hidden sm:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.to);
              return (
                <a
                  key={link.to}
                  href={link.to}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(link.to);
                  }}
                  className={`font-mono text-sm transition-colors ${
                    active
                      ? 'text-[#00ff2b]'
                      : 'text-[#999999] hover:text-[#fafafa]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn-magnetic inline-flex items-center gap-1.5 bg-[#00ff2b] text-[#0a0a0a] font-mono text-xs font-semibold px-3.5 py-1.5 rounded-[6px] hover:bg-[#00ff2b]/90 hover:-translate-y-0.5"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="sm:hidden p-2 rounded-[6px] border border-[#2e2e2e] text-[#999999] hover:text-[#fafafa] hover:border-[#00ff2b]/60 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <nav className="sm:hidden border-t border-[#2e2e2e] bg-[#0a0a0a] px-5 py-4 flex flex-col gap-3">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.to);
              return (
                <a
                  key={link.to}
                  href={link.to}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(link.to);
                  }}
                  className={`font-mono text-sm py-1 transition-colors ${
                    active ? 'text-[#00ff2b]' : 'text-[#999999] hover:text-[#fafafa]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-1.5 bg-[#00ff2b] text-[#0a0a0a] font-mono text-sm font-semibold px-4 py-2 rounded-[6px] hover:bg-[#00ff2b]/90"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t border-[#2e2e2e] bg-[#0a0a0a]">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-mono text-xs text-[#999999]">
            // © 2026 {PROFILE.name}
          </div>

          <div className="flex items-center gap-4">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-[#999999] hover:text-[#00ff2b] transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-[#999999] hover:text-[#00ff2b] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="text-[#999999] hover:text-[#00ff2b] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

