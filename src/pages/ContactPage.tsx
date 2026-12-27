import { useState, type MouseEvent } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SpotlightCard } from '../components/SpotlightCard';

export function ContactPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };

  const waNumber = PROFILE.phone.replace(/\D/g, '');

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-6 py-16 sm:py-20">
      <div className="mb-12">
        <p className="font-mono text-sm mb-3">
          <span className="text-[#999999]">/* </span>
          <span className="text-[#00ff2b]">Get in Touch</span>
          <span className="text-[#999999]"> */</span>
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.025em] text-[#fafafa] mb-4">
          Contact
        </h1>
        <p className="text-base text-[#999999] max-w-xl leading-relaxed">
          Have a project, Software Engineer role, or AI collaboration in mind? Connect with me directly on any channel below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Connect Grid */}
        <div className="lg:col-span-7">
          <h2 className="font-mono text-base text-[#fafafa] mb-5">
            // Connect
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SpotlightCard
              tiltStrength={2}
              className="apple-glass apple-glass-rim rounded-[10px] border border-[#2e2e2e]/80 hover:border-[#00ff2b]/70 sm:col-span-2"
            >
              <div className="flex items-center justify-between gap-2 p-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group flex items-center gap-4 min-w-0"
                >
                  <div className="w-10 h-10 rounded-[6px] bg-[#1f1f1f] border border-[#2e2e2e] flex items-center justify-center text-[#999999] group-hover:text-[#00ff2b] transition-colors shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-sm text-[#fafafa] group-hover:text-[#00ff2b] transition-colors">
                      Email
                    </div>
                    <div className="font-mono text-xs text-[#999999] truncate">
                      {PROFILE.email}
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className={`shrink-0 inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1.5 rounded-[6px] border transition-colors cursor-pointer ${
                    copied
                      ? 'border-[#00ff2b] bg-[#00ff2b]/15 text-[#00ff2b]'
                      : 'border-[#2e2e2e] bg-[#1f1f1f] text-[#999999] hover:text-[#fafafa] hover:border-[#00ff2b]/60'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>copy</span>
                    </>
                  )}
                </button>
              </div>
            </SpotlightCard>

            <SpotlightCard
              tiltStrength={2}
              className="apple-glass apple-glass-rim rounded-[10px] border border-[#2e2e2e]/80 hover:border-[#00ff2b]/70"
            >
              <a
                href={`https://wa.me/${waNumber}`}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 p-4"
              >
                <div className="w-10 h-10 rounded-[6px] bg-[#1f1f1f] border border-[#2e2e2e] flex items-center justify-center text-[#999999] group-hover:text-[#00ff2b] transition-colors">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-mono text-sm text-[#fafafa] group-hover:text-[#00ff2b] transition-colors">
                    WhatsApp
                  </div>
                  <div className="font-mono text-xs text-[#999999]">
                    {PROFILE.phone}
                  </div>
                </div>
              </a>
            </SpotlightCard>

            <SpotlightCard
              tiltStrength={2}
              className="apple-glass apple-glass-rim rounded-[10px] border border-[#2e2e2e]/80 hover:border-[#00ff2b]/70"
            >
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 p-4"
              >
                <div className="w-10 h-10 rounded-[6px] bg-[#1f1f1f] border border-[#2e2e2e] flex items-center justify-center text-[#999999] group-hover:text-[#00ff2b] transition-colors">
                  <Github className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-mono text-sm text-[#fafafa] group-hover:text-[#00ff2b] transition-colors">
                    GitHub
                  </div>
                  <div className="font-mono text-xs text-[#999999]">
                    github.com/shaqib-khan
                  </div>
                </div>
              </a>
            </SpotlightCard>

            <SpotlightCard
              tiltStrength={2}
              className="apple-glass apple-glass-rim rounded-[10px] border border-[#2e2e2e]/80 hover:border-[#00ff2b]/70 sm:col-span-2"
            >
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 p-4"
              >
                <div className="w-10 h-10 rounded-[6px] bg-[#1f1f1f] border border-[#2e2e2e] flex items-center justify-center text-[#999999] group-hover:text-[#00ff2b] transition-colors">
                  <Linkedin className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-mono text-sm text-[#fafafa] group-hover:text-[#00ff2b] transition-colors">
                    LinkedIn
                  </div>
                  <div className="font-mono text-xs text-[#999999]">
                    linkedin.com/in/shaqib-khan/
                  </div>
                </div>
              </a>
            </SpotlightCard>
          </div>
        </div>

        {/* Availability Card */}
        <div className="lg:col-span-5">
          <h2 className="font-mono text-base text-[#fafafa] mb-5">
            // Status
          </h2>
          <div className="apple-glass apple-glass-rim p-6 rounded-[10px] border border-[#2e2e2e]/80">
            <h3 className="font-mono text-sm mb-3">
              <span className="text-[#999999]">/* </span>
              <span className="text-[#00ff2b]">Availability</span>
              <span className="text-[#999999]"> */</span>
            </h3>
            <p className="text-sm text-[#999999] leading-relaxed mb-4">
              {PROFILE.availability}
            </p>
            <div className="font-mono text-xs text-[#fafafa]/80 pt-3 border-t border-[#2e2e2e]">
              {PROFILE.location}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
