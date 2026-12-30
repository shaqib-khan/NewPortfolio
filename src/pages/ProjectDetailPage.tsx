import { ArrowLeft, ArrowRight, Check, ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { useRouter } from '../lib/router';

export function ProjectDetailPage({ slug }: { slug: string }) {
  const { navigate } = useRouter();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : undefined;
  const nextProject =
    projectIndex >= 0 ? PROJECTS[(projectIndex + 1) % PROJECTS.length] : undefined;

  const handleBackToProjects = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    navigate('#projects');
  };

  if (!project) {
    return (
      <div className="w-full bg-[#0a0a0a] text-[#fafafa] min-h-[70vh]">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 py-20">
          <button
            type="button"
            onClick={handleBackToProjects}
            className="inline-flex items-center gap-2 font-mono text-sm text-[#999999] hover:text-[#00ff2b] mb-8 cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </button>
          <h1 className="text-3xl font-semibold text-[#fafafa] mb-3">
            Project not found
          </h1>
          <p className="font-mono text-sm text-[#999999]">
            // No project matched slug "{slug}"
          </p>
        </div>
      </div>
    );
  }

  return (
    <article className="w-full bg-[#0a0a0a] text-[#fafafa]">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 py-12 sm:py-20">
        {/* Back to Projects */}
        <a
          href="/#projects"
          onClick={handleBackToProjects}
          className="group inline-flex items-center gap-2 font-mono text-sm text-[#999999] hover:text-[#00ff2b] transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
          <span>Back to Projects</span>
        </a>

        {/* Header */}
        <header className="mb-12">
          <p className="font-mono text-xs sm:text-sm tracking-[0.02em] text-[#999999]">
            {project.category} · {project.year}
          </p>
          <div className="w-12 h-[2px] bg-[#00ff2b] mt-3.5 mb-6" />
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] leading-[1.06] text-[#fafafa] mb-6">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-[#999999] leading-[1.7] max-w-3xl">
            {project.fullDescription}
          </p>

          {/* Repository & Live Demo Links */}
          <div className="flex flex-wrap items-center gap-5 mt-8">
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#00ff2b] text-[#0a0a0a] font-mono text-sm font-medium px-5 py-2.5 rounded-[6px] hover:bg-[#00ff2b]/90 transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub Repository</span>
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
        </header>

        {/* Project Screenshot Gallery */}
        <section className="mb-16">
          <div className="aspect-video w-full overflow-hidden">
            <img
              src={project.coverImage}
              alt={`${project.title} screenshot`}
              className="w-full h-full object-contain"
            />
          </div>
          <p className="mt-3 text-xs sm:text-sm text-[#999999]">
            {project.imageCaption}
          </p>
        </section>

        {/* Case Study Details */}
        <div className="space-y-12 border-t border-[#2e2e2e] pt-12">
          {/* Problem Statement */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
            <h2 className="md:col-span-4 font-mono text-sm sm:text-base text-[#fafafa]">
              // Problem Statement
            </h2>
            <p className="md:col-span-8 text-base text-[#999999] leading-[1.7]">
              {project.problemStatement}
            </p>
          </section>

          {/* My Role & Responsibilities */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 border-t border-[#2e2e2e] pt-10">
            <h2 className="md:col-span-4 font-mono text-sm sm:text-base text-[#fafafa]">
              // Role & Responsibilities
            </h2>
            <ul className="md:col-span-8 space-y-3">
              {project.role.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-base text-[#999999] leading-[1.65]"
                >
                  <span className="font-mono text-[#00ff2b] shrink-0">→</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Technology Stack */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 border-t border-[#2e2e2e] pt-10">
            <h2 className="md:col-span-4 font-mono text-sm sm:text-base text-[#fafafa]">
              // Technology Stack
            </h2>
            <div className="md:col-span-8 flex flex-wrap gap-2.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-3 py-1.5 rounded-[6px] bg-[#1a1a1a] border border-[#2e2e2e] text-[#fafafa]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Key Features */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 border-t border-[#2e2e2e] pt-10">
            <h2 className="md:col-span-4 font-mono text-sm sm:text-base text-[#fafafa]">
              // Key Features
            </h2>
            <ul className="md:col-span-8 space-y-3">
              {project.features.map((feature, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-base text-[#999999] leading-[1.65]"
                >
                  <Check className="w-4 h-4 text-[#00ff2b] shrink-0 mt-1.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Technical Challenges & Solutions */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 border-t border-[#2e2e2e] pt-10">
            <h2 className="md:col-span-4 font-mono text-sm sm:text-base text-[#fafafa]">
              // Challenges & Solutions
            </h2>
            <div className="md:col-span-8 space-y-6">
              {project.challengesAndSolutions.map((item, i) => (
                <div key={i} className="space-y-1.5">
                  <p className="text-base font-medium text-[#fafafa]">
                    {item.challenge}
                  </p>
                  <p className="text-base text-[#999999] leading-[1.65]">
                    {item.solution}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Footer Navigation */}
        <footer className="mt-16 pt-8 border-t border-[#2e2e2e] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleBackToProjects}
            className="group inline-flex items-center gap-2 font-mono text-sm text-[#999999] hover:text-[#00ff2b] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>Back to Projects</span>
          </button>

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
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          )}
        </footer>
      </div>
    </article>
  );
}
