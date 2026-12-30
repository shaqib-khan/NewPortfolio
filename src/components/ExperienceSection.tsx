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
            className="apple-glass apple-glass-rim p-6 sm:p-8 rounded-[10px] border border-[#2e2e2e]/80 hover:border-[#00ff2b]/50"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
              {/* Left Summary Column */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-5">
                <div>
                  <span className="inline-block font-mono text-xs text-[#999999] mb-2">
                    {item.period}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-semibold text-[#fafafa]">
                    {item.role}
                  </h3>
                  <p className="font-mono text-sm text-[#00ff2b] mt-1">
                    {item.company}
                  </p>
                  <p className="text-sm sm:text-base text-[#999999] leading-relaxed mt-4">
                    {item.summary}
                  </p>
                </div>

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
              </div>

              {/* Right Contributions Column */}
              <div className="lg:col-span-7 lg:border-l lg:border-[#2e2e2e] lg:pl-8 space-y-5">
                {item.contributions.map((contrib) => (
                  <div key={contrib.label} className="space-y-1">
                    <h4 className="font-mono text-xs sm:text-sm text-[#fafafa] flex items-center gap-2">
                      <span className="text-[#00ff2b]">//</span>
                      <span>{contrib.label}</span>
                    </h4>
                    <p className="text-sm text-[#999999] leading-relaxed">
                      {contrib.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>

      {/* Leadership / Extracurricular */}
      <div className="mt-12 pt-8 border-t border-[#2e2e2e]">
        <h3 className="font-mono text-base text-[#fafafa] mb-5">
          // Beyond the Code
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
