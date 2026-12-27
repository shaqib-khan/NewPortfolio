import { ArrowRight, ExternalLink } from 'lucide-react';
import type { Project } from '../data/portfolio';
import { useRouter } from '../lib/router';
import { SpotlightCard } from './SpotlightCard';

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const { navigate } = useRouter();

  return (
    <SpotlightCard
      className={`apple-glass apple-glass-rim rounded-[10px] border border-[#2e2e2e]/80 hover:border-[#00ff2b]/70 ${
        featured ? 'md:col-span-2' : ''
      }`}
    >
      <a
        href={`/work/${project.slug}`}
        onClick={(e) => {
          e.preventDefault();
          navigate(`/work/${project.slug}`);
        }}
        className={`group flex flex-col justify-between p-5 sm:p-6 h-full ${
          featured ? 'md:p-7' : ''
        }`}
      >
        <div className={featured ? 'md:grid md:grid-cols-12 md:gap-8 md:items-start' : ''}>
          <div className={featured ? 'md:col-span-7' : ''}>
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                {featured && (
                  <span className="inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-[#00ff2b] mb-1.5">
                    /* Featured Flagship */
                  </span>
                )}
                <h3 className="font-mono text-lg font-medium text-[#fafafa] group-hover:text-[#00ff2b] transition-colors">
                  {project.title}
                </h3>
              </div>
              <ArrowRight className="w-4 h-4 text-[#999999] group-hover:text-[#00ff2b] group-hover:translate-x-1 transition-all shrink-0 mt-1" />
            </div>

            <p className="text-sm text-[#999999] leading-relaxed mb-5">
              {project.shortDescription}
            </p>

            <div className="flex flex-wrap gap-2 mb-6 md:mb-0">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-2.5 py-1 rounded-[6px] bg-[#262626] text-[#fafafa]/85"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {featured && (
            <div className="md:col-span-5 space-y-2.5 mb-6 md:mb-0 md:border-l md:border-[#2e2e2e] md:pl-6">
              <div className="font-mono text-[11px] text-[#999999] mb-2">
                // Highlights
              </div>
              {project.features.slice(0, 3).map((feat) => (
                <div
                  key={feat}
                  className="flex items-start gap-2 text-xs text-[#fafafa]/85 leading-relaxed"
                >
                  <span className="font-mono text-[#00ff2b] shrink-0">→</span>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="pt-4 mt-5 border-t border-[#2e2e2e] flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span className="text-[#00ff2b]">// {project.impact}</span>
          {project.demoUrl && (
            <span className="inline-flex items-center gap-1 text-[#999999] group-hover:text-[#fafafa] shrink-0">
              <ExternalLink className="w-3 h-3 text-[#00ff2b]" />
              Live
            </span>
          )}
        </div>
      </a>
    </SpotlightCard>
  );
}
