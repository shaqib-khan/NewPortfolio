import { PROJECTS } from '../data/portfolio';
import { ProjectCard } from '../components/ProjectCard';

export function WorkPage() {
  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-6 py-16 sm:py-20">
      <div className="mb-12">
        <p className="font-mono text-sm mb-3">
          <span className="text-[#999999]">/* </span>
          <span className="text-[#00ff2b]">Selected Builds</span>
          <span className="text-[#999999]"> */</span>
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.025em] text-[#fafafa] mb-4">
          Work
        </h1>
        <p className="text-base text-[#999999] max-w-2xl leading-relaxed">
          Full-stack web applications, data science analyses, and rapid prototyping builds focused on reliability, security, and practical impact.
        </p>
      </div>

      <div className="flex items-center gap-4 mb-8">
        <h2 className="font-mono text-sm text-[#fafafa] whitespace-nowrap">
          // Projects
        </h2>
        <div className="h-px flex-1 bg-[#2e2e2e]" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((project, idx) => (
          <ProjectCard
            key={project.slug}
            project={project}
            featured={PROJECTS.length % 2 === 1 && idx === PROJECTS.length - 1}
          />
        ))}
      </div>
    </div>
  );
}

