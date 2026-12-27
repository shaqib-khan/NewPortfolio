import { ArrowRight } from 'lucide-react';
import { ABOUT_DATA } from '../data/portfolio';
import { SpotlightCard } from '../components/SpotlightCard';
import { TechIcon } from '../components/TechIcon';
import { useRouter } from '../lib/router';

export function AboutPage() {
  const { navigate } = useRouter();
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left Column */}
        <div className="lg:col-span-7 space-y-10">
          <div>
            <p className="font-mono text-sm mb-3">
              <span className="text-[#999999]">/* </span>
              <span className="text-[#00ff2b]">Developer Profile</span>
              <span className="text-[#999999]"> */</span>
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.025em] text-[#fafafa] mb-8">
              About
            </h1>

            {/* Compact Portrait Section under About heading */}
            <div className="relative w-full max-w-[190px] sm:max-w-[210px] mx-auto sm:mx-0 mb-8">
              <div
                aria-hidden="true"
                className="portrait-backlight pointer-events-none absolute -inset-4 rounded-[24px] bg-gradient-to-tr from-white/15 via-white/5 to-transparent blur-2xl"
              />

              <SpotlightCard
                tiltStrength={4.5}
                className="group apple-glass apple-glass-rim portrait-glass rounded-2xl p-2 overflow-hidden"
              >
                <div className="relative overflow-hidden rounded-xl bg-[#0a0a0a]">
                  <img
                    src="/portrait.jpg"
                    alt="Portrait of Shaqib Khan"
                    className="w-full aspect-square object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0a0a0a]/70 via-transparent to-transparent"
                  />

                  <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg apple-glass border border-white/15">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#fafafa]">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00ff2b] opacity-75" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#00ff2b] shadow-[0_0_8px_#00ff2b]" />
                      </span>
                      Open to work
                    </span>
                    <span className="font-mono text-[10px] text-[#999999]">
                      Lucknow
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </div>

            <div className="space-y-4 text-base text-[#999999] leading-relaxed">
              <p>{ABOUT_DATA.paragraphs[0]}</p>
              <p>{ABOUT_DATA.paragraphs[1]}</p>
            </div>
          </div>

          {/* Philosophy */}
          <div className="pt-6 border-t border-[#2e2e2e]">
            <h2 className="font-mono text-base text-[#fafafa] mb-5">
              // Philosophy
            </h2>
            <div className="apple-glass apple-glass-rim p-5 rounded-[10px] border border-[#2e2e2e]/80 space-y-4">
              <p className="text-sm sm:text-base text-[#999999] leading-relaxed">
                {ABOUT_DATA.philosophyText}
              </p>
              <p className="font-mono text-xs sm:text-sm text-[#00ff2b]">
                {ABOUT_DATA.philosophyQuote}
              </p>
            </div>
          </div>

          {/* Proof-Linked Skills Matrix */}
          <div className="pt-6 border-t border-[#2e2e2e]">
            <h2 className="font-mono text-base text-[#fafafa] mb-5">
              // Proof-Linked Skills
            </h2>
            <div className="divide-y divide-[#2e2e2e] border-t border-b border-[#2e2e2e]">
              {ABOUT_DATA.proofSkills.map((row) => (
                <a
                  key={row.category}
                  href={`/work/${row.projectSlug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/work/${row.projectSlug}`);
                  }}
                  className="group py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-white/[0.02] px-2 -mx-2 rounded-[6px] transition-colors"
                >
                  <div>
                    <div className="font-mono text-sm text-[#fafafa] group-hover:text-[#00ff2b] transition-colors">
                      {row.category}
                    </div>
                    <div className="font-mono text-xs text-[#999999] mt-0.5">
                      {row.tools}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#00ff2b] shrink-0">
                    <span>{row.projectTitle}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar (2-col on tablet, 1-col on mobile & desktop) */}
        <aside className="lg:col-span-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6 lg:gap-8 content-start">
          {/* Technical & Soft Skills */}
          <SpotlightCard
            tiltStrength={2}
            className="apple-glass apple-glass-rim p-5 sm:p-6 rounded-[10px] border border-[#2e2e2e]/80 hover:border-[#00ff2b]/50 md:col-span-2 lg:col-span-1"
          >
            <h2 className="font-mono text-sm mb-4">
              <span className="text-[#999999]">/* </span>
              <span className="text-[#00ff2b]">Technical Skills</span>
              <span className="text-[#999999]"> */</span>
            </h2>
            <ul className="space-y-4">
              {ABOUT_DATA.technicalSkills.map((skill) => (
                <li key={skill.label}>
                  <div className="font-mono text-xs text-[#fafafa] font-medium mb-1.5">
                    {skill.label}
                  </div>
                  <div className="flex flex-wrap gap-x-3.5 gap-y-1.5">
                    {skill.value.split(',').map((raw) => {
                      const item = raw.trim();
                      return (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1.5 text-xs text-[#999999]"
                        >
                          <TechIcon name={item} />
                          <span>{item}</span>
                        </span>
                      );
                    })}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-5 pt-4 border-t border-[#2e2e2e]">
              <h3 className="font-mono text-xs mb-2">
                <span className="text-[#999999]">/* </span>
                <span className="text-[#00ff2b]">Soft Skills</span>
                <span className="text-[#999999]"> */</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#999999] leading-relaxed">
                {ABOUT_DATA.softSkills}
              </p>
            </div>
          </SpotlightCard>

          {/* Stack */}
          <SpotlightCard
            tiltStrength={2}
            className="apple-glass apple-glass-rim p-6 rounded-[10px] border border-[#2e2e2e]/80 hover:border-[#00ff2b]/50"
          >
            <h2 className="font-mono text-sm mb-4">
              <span className="text-[#999999]">/* </span>
              <span className="text-[#00ff2b]">Stack</span>
              <span className="text-[#999999]"> */</span>
            </h2>
            <div className="flex flex-wrap gap-2">
              {ABOUT_DATA.stack.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 font-mono text-xs px-2.5 py-1.5 rounded-[6px] bg-[#262626]/90 border border-[#2e2e2e] text-[#fafafa]"
                >
                  <TechIcon name={item} />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </SpotlightCard>

          {/* Education */}
          <SpotlightCard
            tiltStrength={2}
            className="apple-glass apple-glass-rim p-6 rounded-[10px] border border-[#2e2e2e]/80 hover:border-[#00ff2b]/50"
          >
            <h2 className="font-mono text-sm mb-4">
              <span className="text-[#999999]">/* </span>
              <span className="text-[#00ff2b]">Education</span>
              <span className="text-[#999999]"> */</span>
            </h2>
            <div className="space-y-4">
              {ABOUT_DATA.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="pb-3 border-b border-[#2e2e2e] last:border-b-0 last:pb-0"
                >
                  <div className="text-sm font-medium text-[#fafafa]">
                    {edu.degree}
                  </div>
                  <div className="font-mono text-xs text-[#999999] mt-0.5">
                    {edu.school}
                  </div>
                  <div className="font-mono text-[11px] text-[#00ff2b] mt-1">
                    {edu.period}
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </aside>
      </div>
    </div>
  );
}
