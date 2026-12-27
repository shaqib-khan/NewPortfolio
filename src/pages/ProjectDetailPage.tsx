import { ArrowLeft, ArrowRight, Check, ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { useRouter } from '../lib/router';

export function ProjectDetailPage({ slug }: { slug: string }) {
  const { navigate } = useRouter();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : undefined;
  const nextProject =
    projectIndex >= 0 ? PROJECTS[(projectIndex + 1) % PROJECTS.length] : undefined;

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto px-5 sm:px-6 py-20">
        <button
          type="button"
          onClick={() => navigate('/work')}
          className="inline-flex items-center gap-2 font-mono text-sm text-[#999999] hover:text-[#00ff2b] mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Work</span>
        </button>
        <h1 className="text-3xl font-bold text-[#fafafa] mb-3">
          Project not found
        </h1>
        <p className="font-mono text-sm text-[#999999]">
          // No project matched slug "{slug}"
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
      <a
        href="/work"
        onClick={(e) => {
          e.preventDefault();
          navigate('/work');
        }}
        className="inline-flex items-center gap-2 font-mono text-sm text-[#999999] hover:text-[#00ff2b] transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Work</span>
      </a>

      <div className="font-mono text-xs text-[#999999] mb-2">
        // {project.year}
      </div>

      <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-[-0.025em] text-[#fafafa] mb-5">
        {project.title}
      </h1>

      <p className="text-base sm:text-lg text-[#999999] leading-relaxed mb-6">
        {project.fullDescription}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="font-mono text-xs px-3 py-1 rounded-[6px] bg-[#262626] text-[#fafafa]"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="p-4 rounded-[6px] bg-[#121212] border border-[#2e2e2e] font-mono text-sm text-[#00ff2b] mb-10">
        // Impact: {project.impact}
      </div>

      {/* Challenges */}
      <section className="mb-10">
        <h2 className="font-mono text-base text-[#fafafa] mb-4">
          // Challenges
        </h2>
        <ul className="space-y-3">
          {project.challenges.map((challenge, i) => (
            <li
              key={i}
              className="flex items-start gap-3 text-sm sm:text-base text-[#999999] leading-relaxed"
            >
              <span className="font-mono text-[#00ff2b] shrink-0">→</span>
              <span>{challenge}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Features */}
      <section className="mb-12">
        <h2 className="font-mono text-base text-[#fafafa] mb-4">
          // Features
        </h2>
        <ul className="space-y-3">
          {project.features.map((feature, i) => (
            <li
              key={i}
              className="flex items-start gap-3 text-sm sm:text-base text-[#999999] leading-relaxed"
            >
              <Check className="w-4 h-4 text-[#00ff2b] shrink-0 mt-1" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Action Buttons & Next Project */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-4 pt-6 border-t border-[#2e2e2e]">
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={project.codeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-[#00ff2b] text-[#0a0a0a] font-mono text-sm font-medium px-5 py-2.5 rounded-[6px] hover:bg-[#00ff2b]/90 transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>View Code</span>
          </a>

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#121212] border border-[#2e2e2e] text-[#fafafa] font-mono text-sm px-5 py-2.5 rounded-[6px] hover:border-[#00ff2b] transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Live Demo</span>
            </a>
          )}
        </div>

        {nextProject && nextProject.slug !== project.slug && (
          <a
            href={`/work/${nextProject.slug}`}
            onClick={(e) => {
              e.preventDefault();
              navigate(`/work/${nextProject.slug}`);
            }}
            className="group inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-[#999999] hover:text-[#00ff2b] transition-colors"
          >
            <span>Next: {nextProject.title}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        )}
      </div>
    </div>
  );
}

