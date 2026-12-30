import { EXPERIENCE_DATA } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

export function ExperienceSection() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
      <div className="mb-10">
        <p className="font-mono text-sm mb-3">
          <span className="text-[#999999]">/* </span>
          <span className="text-[#00ff2b]">Work History</span>
          <span className="text-[#999999]"> */</span>
        </p>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-[-0.025em] text-[#fafafa]">
          Experience
        </h2>
      </div>

      <div className="space-y-6">
        {EXPERIENCE_DATA.roles.map((item) => (
          <SpotlightCard
            key={`${item.role}-${item.company}`}
            tiltStrength={2}
            className="apple-glass apple-glass-rim p-6 sm:p-7 rounded-[10px] border border-[#2e2e2e]/80 hover:border-[#00ff2b]/50"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-[#fafafa]">
                  {item.role}
                </h3>
                <p className="font-mono text-sm text-[#00ff2b] mt-0.5">
                  {item.company}
                </p>
              </div>
              <span className="font-mono text-xs text-[#999999] shrink-0">
                {item.period}
              </span>
            </div>

            <ul className="space-y-2.5 mb-5">
              {item.highlights.map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-base text-[#999999] leading-relaxed"
                >
                  <span className="font-mono text-[#00ff2b] shrink-0">→</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-[#2e2e2e]">
              {item.tools.map((tool) => (
                <span
                  key={tool}
                  className="font-mono text-xs px-2.5 py-1 rounded-[6px] bg-[#1a1a1a] border border-[#2e2e2e] text-[#fafafa]/90"
                >
                  {tool}
                </span>
              ))}
            </div>
          </SpotlightCard>
        ))}
      </div>

      {/* Leadership / Extracurricular */}
      <div className="mt-12 pt-8 border-t border-[#2e2e2e]">
        <h3 className="font-mono text-base text-[#fafafa] mb-5">
          // Leadership & Extracurricular
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {EXPERIENCE_DATA.extracurricular.map((item) => (
            <SpotlightCard
              key={item.title}
              tiltStrength={2}
              className="apple-glass apple-glass-rim p-5 rounded-[10px] border border-[#2e2e2e]/80 hover:border-[#00ff2b]/50"
            >
              <div className="flex items-baseline justify-between gap-2 mb-1.5">
                <h4 className="font-mono text-sm font-medium text-[#fafafa]">
                  {item.title}
                </h4>
                <span className="font-mono text-[11px] text-[#999999] shrink-0">
                  {item.period}
                </span>
              </div>
              <p className="font-mono text-xs text-[#00ff2b] mb-2.5">
                {item.organization}
              </p>
              <p className="text-sm text-[#999999] leading-relaxed">
                {item.description}
              </p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </div>
  );
}

