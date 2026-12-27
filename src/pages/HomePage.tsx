import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowRight, ArrowUpRight, Globe } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';
import { useRouter } from '../lib/router';
import { ProjectCard } from '../components/ProjectCard';

export function HomePage() {
  const { navigate } = useRouter();
  const heroRef = useRef<HTMLElement | null>(null);
  const [gridPos, setGridPos] = useState({ x: 50, y: 50, active: false });
  const [istTime, setIstTime] = useState(() =>
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(new Date())
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIstTime(
        new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        }).format(new Date())
      );
    }, 15000);
    return () => window.clearInterval(timer);
  }, []);

  const handleHeroMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setGridPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div>
      {/* Hero Section with Interactive 50px Engineering Grid */}
      <section
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={() => setGridPos((prev) => ({ ...prev, active: false }))}
        className="relative min-h-[70vh] sm:min-h-[80vh] flex items-center bg-grid border-b border-[#2e2e2e]/60 overflow-hidden"
      >
        {/* Cursor-illuminated neon-green grid overlay */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-grid-glow transition-opacity duration-500 ${
            gridPos.active ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            WebkitMaskImage: `radial-gradient(320px circle at ${gridPos.x}px ${gridPos.y}px, black 0%, transparent 75%)`,
            maskImage: `radial-gradient(320px circle at ${gridPos.x}px ${gridPos.y}px, black 0%, transparent 75%)`,
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20 w-full">
          <p className="font-mono text-xs sm:text-sm mb-4 sm:mb-5 reveal-apple">
            <span className="text-[#999999]">/* </span>
            <span className="text-[#00ff2b]">{PROFILE.eyebrow}</span>
            <span className="text-[#999999]"> */</span>
          </p>

          <h1
            className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-[-0.025em] leading-[1.1] mb-5 sm:mb-6 max-w-3xl reveal-apple"
            style={{ animationDelay: '70ms' }}
          >
            <span className="text-[#fafafa] block">{PROFILE.heroHeadline}</span>
            <span className="text-[#999999] block mt-1.5 sm:mt-1">
              {PROFILE.heroSubheadline}
            </span>
          </h1>

          <p
            className="text-sm sm:text-lg text-[#999999] max-w-2xl leading-relaxed mb-7 sm:mb-9 reveal-apple"
            style={{ animationDelay: '140ms' }}
          >
            {PROFILE.heroBio}
          </p>

          <div
            className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 reveal-apple"
            style={{ animationDelay: '210ms' }}
          >
            <a
              href="/work"
              onClick={(e) => {
                e.preventDefault();
                navigate('/work');
              }}
              className="btn-magnetic inline-flex items-center justify-center gap-2 bg-[#00ff2b] text-[#0a0a0a] font-mono text-sm font-medium px-5 py-2.5 rounded-[6px] hover:bg-[#00ff2b]/90 hover:-translate-y-0.5"
            >
              <span>View Work</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('/contact');
              }}
              className="apple-glass inline-flex items-center justify-center gap-2 border border-[#2e2e2e] text-[#fafafa] font-mono text-sm px-5 py-2.5 rounded-[6px] hover:border-[#00ff2b]/70 transition-colors"
            >
              <span>Contact Me</span>
            </a>
          </div>

          {/* Live Terminal Status Bar */}
          <div
            className="mt-12 pt-6 border-t border-[#2e2e2e]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs reveal-apple"
            style={{ animationDelay: '280ms' }}
          >
            <div className="flex flex-wrap items-center gap-3 text-[#999999]">
              <span className="inline-flex items-center gap-2 text-[#fafafa]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00ff2b] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00ff2b] shadow-[0_0_8px_#00ff2b]" />
                </span>
                ONLINE
              </span>
              <span className="text-[#2e2e2e]">|</span>
              <span className="inline-flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#00ff2b]" />
                Lucknow, India · {istTime} IST
              </span>
            </div>

            <div className="flex items-center gap-5">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[#999999] hover:text-[#00ff2b] transition-colors"
              >
                GitHub
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[#999999] hover:text-[#00ff2b] transition-colors"
              >
                LinkedIn
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="flex items-center gap-4 mb-10 reveal-apple">
          <h2 className="font-mono text-sm sm:text-base text-[#fafafa] whitespace-nowrap">
            // Featured Work
          </h2>
          <div className="h-px flex-1 bg-[#2e2e2e]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.slice(0, 3).map((project, idx, arr) => (
            <ProjectCard
              key={project.slug}
              project={project}
              featured={arr.length % 2 === 1 && idx === arr.length - 1}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
