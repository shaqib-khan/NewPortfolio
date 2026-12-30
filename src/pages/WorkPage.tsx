import { ProjectsShowcase } from '../components/ProjectsShowcase';

export function WorkPage() {
  return (
    <div>
      <div className="max-w-5xl mx-auto px-5 sm:px-6 py-16 sm:py-20">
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

      <ProjectsShowcase />
    </div>
  );
}
