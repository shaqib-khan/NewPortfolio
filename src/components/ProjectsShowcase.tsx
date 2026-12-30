import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { PROJECTS, type Project } from '../data/portfolio';
import { useRouter } from '../lib/router';

const EASE_OUT_SMOOTH = [0.16, 1, 0.3, 1] as const;
const VIEWPORT_CONFIG = { once: true, amount: 0.15 } as const;

interface ProjectRowProps {
  project: Project;
  index: number;
  onSelect: (slug: string) => void;
}

function ProjectRow({ project, index, onSelect }: ProjectRowProps) {
  const rowRef = useRef<HTMLElement | null>(null);
  // Even indices (0, 2, 4): Text Left | Image Right
  // Odd indices (1, 3, 5): Image Left | Text Right
  const isImageLeft = index % 2 === 1;

  // Scroll-driven animation on each project picture as you scroll up/down
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start 95%', 'center 65%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.4,
  });

  const imageX = useTransform(
    smoothProgress,
    [0, 1],
    [isImageLeft ? -90 : 90, 0]
  );
  const imageScale = useTransform(smoothProgress, [0, 1], [0.9, 1]);
  const imageOpacity = useTransform(smoothProgress, [0, 0.4, 1], [0.15, 0.8, 1]);

  const textInitialX = isImageLeft ? 48 : -48;

  const handleNavigate = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onSelect(project.slug);
  };

  return (
    <article
      ref={rowRef}
      className="py-14 sm:py-16 md:py-20 lg:py-[112px] border-t border-[#2e2e2e] first:border-t-0"
    >
      <div className="flex flex-col lg:flex-row lg:items-center gap-7 sm:gap-8 md:gap-10 lg:gap-14 xl:gap-16">
        {/* Image Column (60% on desktop, always first on mobile) */}
        <motion.div
          style={{
            x: imageX,
            scale: imageScale,
            opacity: imageOpacity,
          }}
          className={`w-full lg:w-[60%] order-1 will-change-transform ${
            isImageLeft ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <a
            href={`/work/${project.slug}`}
            onClick={handleNavigate}
            className="group block w-full focus:outline-none"
            aria-label={`Behind the build: ${project.title}`}
          >
            <div className="aspect-video w-full overflow-hidden">
              <img
                src={project.coverImage}
                alt={`${project.title} project cover`}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <p className="mt-3 text-xs sm:text-sm text-[#999999] leading-relaxed">
              {project.imageCaption}
            </p>
          </a>
        </motion.div>

        {/* Text Column (40% on desktop, second on mobile, always left-aligned) */}
        <div
          className={`w-full lg:w-[40%] text-left order-2 ${
            isImageLeft ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <motion.p
            initial={{ opacity: 0, x: textInitialX }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.8, delay: 0.04, ease: EASE_OUT_SMOOTH }}
            className="font-mono text-xs sm:text-sm tracking-[0.02em] text-[#999999]"
          >
            {project.category}
          </motion.p>

          {/* Thin accent horizontal line animating 0% -> 100% */}
          <div className="w-12 h-[2px] mt-3.5 mb-5 overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              whileInView={{ width: '100%' }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.8, delay: 0.12, ease: EASE_OUT_SMOOTH }}
              className="h-full bg-[#00ff2b]"
            />
          </div>

          <motion.h3
            initial={{ opacity: 0, x: textInitialX }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.8, delay: 0.16, ease: EASE_OUT_SMOOTH }}
            className="text-[32px] sm:text-[44px] md:text-[50px] lg:text-[54px] xl:text-[64px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#fafafa] mb-4 sm:mb-5"
          >
            {project.title}
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, x: textInitialX }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.8, delay: 0.24, ease: EASE_OUT_SMOOTH }}
            className="text-[15px] sm:text-base lg:text-[17px] leading-[1.65] text-[#999999] mb-6 sm:mb-8 max-w-[46ch]"
          >
            {project.shortDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, x: textInitialX }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.8, delay: 0.32, ease: EASE_OUT_SMOOTH }}
          >
            <a
              href={`/work/${project.slug}`}
              onClick={handleNavigate}
              className="group inline-flex items-center gap-2.5 text-[15px] font-medium text-[#fafafa] pb-1 border-b border-[#fafafa]/70 hover:border-[#00ff2b] hover:text-[#00ff2b] transition-colors duration-300"
            >
              <span>Behind the build</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5" />
            </a>
          </motion.div>
        </div>
      </div>
    </article>
  );
}

export function ProjectsShowcase() {
  const { navigate } = useRouter();

  return (
    <section
      id="projects"
      aria-label="Selected Projects"
      className="w-full bg-[#0a0a0a] text-[#fafafa] overflow-x-clip"
    >
      <div className="max-w-[1680px] mx-auto px-[6%] py-8 md:py-12">
        {PROJECTS.map((project, index) => (
          <ProjectRow
            key={project.slug}
            project={project}
            index={index}
            onSelect={(slug) => navigate(`/work/${slug}`)}
          />
        ))}
      </div>
    </section>
  );
}
