const COLORS = [
  { name: '--background', hex: '#0a0a0a', desc: 'Deep Black canvas' },
  { name: '--card', hex: '#121212', desc: 'Graphite surface' },
  { name: '--primary', hex: '#00ff2b', desc: 'Neon Green accent' },
  { name: '--muted', hex: '#262626', desc: 'Subtle Gray pills' },
];

export function StyleguidePage() {
  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-6 py-16 sm:py-20 space-y-14">
      <div>
        <p className="font-mono text-sm mb-3">
          <span className="text-[#999999]">/* </span>
          <span className="text-[#00ff2b]">Design System</span>
          <span className="text-[#999999]"> */</span>
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.025em] text-[#fafafa] mb-4">
          Styleguide
        </h1>
        <p className="text-base text-[#999999] max-w-2xl">
          Core tokens, typography, buttons, and code-syntax components powering this portfolio.
        </p>
      </div>

      {/* Colors */}
      <section>
        <h2 className="font-mono text-base text-[#fafafa] mb-5">// Colors</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COLORS.map((c) => (
            <div
              key={c.name}
              className="p-4 rounded-[6px] bg-[#121212] border border-[#2e2e2e]"
            >
              <div
                className="h-14 rounded-[6px] border border-[#2e2e2e] mb-3"
                style={{ backgroundColor: c.hex }}
              />
              <div className="font-mono text-xs text-[#fafafa]">{c.name}</div>
              <div className="font-mono text-xs text-[#00ff2b] mt-0.5">{c.hex}</div>
              <div className="text-xs text-[#999999] mt-1">{c.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Typography */}
      <section>
        <h2 className="font-mono text-base text-[#fafafa] mb-5">// Typography</h2>
        <div className="p-6 rounded-[6px] bg-[#121212] border border-[#2e2e2e] space-y-4">
          <div className="text-3xl font-bold tracking-[-0.025em]">
            Inter Display Heading — 700
          </div>
          <div className="text-base text-[#999999]">
            Inter Body Copy — 400 regular for clean technical readability.
          </div>
          <div className="font-mono text-sm text-[#00ff2b]">
            JetBrains Mono — /* syntax comments, labels, and metrics */
          </div>
        </div>
      </section>

      {/* Buttons */}
      <section>
        <h2 className="font-mono text-base text-[#fafafa] mb-5">// Buttons</h2>
        <div className="flex flex-wrap gap-3 p-6 rounded-[6px] bg-[#121212] border border-[#2e2e2e]">
          <button
            type="button"
            className="bg-[#00ff2b] text-[#0a0a0a] font-mono text-sm font-medium px-4 py-2 rounded-[6px]"
          >
            Primary
          </button>
          <button
            type="button"
            className="bg-[#1f1f1f] text-[#fafafa] font-mono text-sm px-4 py-2 rounded-[6px]"
          >
            Secondary
          </button>
          <button
            type="button"
            className="border border-[#2e2e2e] text-[#fafafa] font-mono text-sm px-4 py-2 rounded-[6px]"
          >
            Outline
          </button>
          <button
            type="button"
            className="text-[#999999] hover:text-[#fafafa] font-mono text-sm px-4 py-2 rounded-[6px]"
          >
            Ghost
          </button>
          <button
            type="button"
            className="text-[#00ff2b] underline font-mono text-sm px-4 py-2"
          >
            Link
          </button>
        </div>
      </section>

      {/* Cards & Code Labels */}
      <section>
        <h2 className="font-mono text-base text-[#fafafa] mb-5">
          // Cards &amp; Code Labels
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-[6px] bg-[#121212] border border-[#2e2e2e]">
            <div className="font-mono text-sm text-[#fafafa] mb-2">
              Standard Card
            </div>
            <p className="text-sm text-[#999999] mb-4">
              Graphite surface with 1px `#2e2e2e` border and 6px radius.
            </p>
            <span className="font-mono text-xs px-2.5 py-1 rounded-[6px] bg-[#262626] text-[#fafafa]">
              React
            </span>
          </div>

          <div className="p-6 rounded-[6px] bg-[#121212] border border-[#00ff2b]/70">
            <div className="font-mono text-sm text-[#00ff2b] mb-2">
              /* Highlighted Card */
            </div>
            <p className="text-sm text-[#999999] mb-4">
              Active or hovered state with neon-green border accent.
            </p>
            <span className="font-mono text-xs text-[#00ff2b]">
              // 100% reliable system
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

