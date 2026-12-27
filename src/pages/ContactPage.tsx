import { useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SpotlightCard } from '../components/SpotlightCard';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMsg = message.trim();
    if (!cleanName || !cleanEmail || !cleanMsg) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${cleanName}`);
    const body = encodeURIComponent(
      `Name: ${cleanName}\nEmail: ${cleanEmail}\n\nMessage:\n${cleanMsg}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setToast(`Opening your mail app to send directly to ${PROFILE.email}.`);

    setName('');
    setEmail('');
    setMessage('');

    window.setTimeout(() => {
      setToast(null);
    }, 6000);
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
          Have a project, Software Engineer role, or AI collaboration in mind? Drop a message or connect directly.
        </p>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="mb-8 p-4 rounded-[6px] apple-glass border border-[#00ff2b] flex items-center gap-3 font-mono text-xs sm:text-sm text-[#fafafa]"
        >
          <CheckCircle2 className="w-4 h-4 text-[#00ff2b] shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Form */}
        <div className="lg:col-span-7">
          <h2 className="font-mono text-base text-[#fafafa] mb-5">
            // Send a Message
          </h2>

          <form
            onSubmit={handleSubmit}
            className="apple-glass apple-glass-rim p-6 rounded-[10px] border border-[#2e2e2e]/80 space-y-5"
          >
            <div>
              <label
                htmlFor="name"
                className="block font-mono text-xs text-[#999999] mb-2"
              >
                // Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full px-3.5 py-2.5 rounded-[6px] bg-[#0a0a0a]/80 border border-[#2e2e2e] text-sm text-[#fafafa] placeholder:text-[#999999]/50 focus:outline-none focus:border-[#00ff2b] transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block font-mono text-xs text-[#999999] mb-2"
              >
                // Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 rounded-[6px] bg-[#0a0a0a]/80 border border-[#2e2e2e] text-sm text-[#fafafa] placeholder:text-[#999999]/50 focus:outline-none focus:border-[#00ff2b] transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block font-mono text-xs text-[#999999] mb-2"
              >
                // Message
              </label>
              <textarea
                id="message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your role, project, or idea..."
                className="w-full px-3.5 py-2.5 rounded-[6px] bg-[#0a0a0a]/80 border border-[#2e2e2e] text-sm text-[#fafafa] placeholder:text-[#999999]/50 focus:outline-none focus:border-[#00ff2b] transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="btn-magnetic w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#00ff2b] text-[#0a0a0a] font-mono text-sm font-medium px-5 py-2.5 rounded-[6px] hover:bg-[#00ff2b]/90 hover:-translate-y-0.5 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Send Message</span>
            </button>
          </form>
        </div>

        {/* Right: Connect + Availability */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <h2 className="font-mono text-base text-[#fafafa] mb-5">
              // Connect
            </h2>

            <div className="space-y-3">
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
                className="apple-glass apple-glass-rim rounded-[10px] border border-[#2e2e2e]/80 hover:border-[#00ff2b]/70"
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
          <div className="apple-glass p-5 rounded-[10px] border border-[#2e2e2e]">
            <h3 className="font-mono text-sm mb-2">
              <span className="text-[#999999]">/* </span>
              <span className="text-[#00ff2b]">Availability</span>
              <span className="text-[#999999]"> */</span>
            </h3>
            <p className="text-sm text-[#999999] leading-relaxed mb-3">
              {PROFILE.availability}
            </p>
            <div className="font-mono text-xs text-[#fafafa]/80">
              {PROFILE.location}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
