import {useRef, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {ArrowUpRight, Github} from 'lucide-react';
import {PROJECTS, type ProjectItem} from '../data/portfolio';
import {ProjectCaseStudyModal} from './ProjectCaseStudyModal';
import {EASE_OUT, Reveal} from './Reveal';
import {SectionHeader} from './SectionHeader';

const FILTERS = [
  {key: 'all', label: 'All'},
  {key: 'ai-ml', label: 'AI / ML'},
  {key: 'cv', label: 'Computer Vision'},
  {key: 'iot', label: 'Industrial IoT'},
] as const;

type FilterKey = (typeof FILTERS)[number]['key'];

export function PortfolioSection() {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const visibleProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterKey === filter);

  const activeProject = activeIndex === null ? null : PROJECTS[activeIndex];

  const handleOpenModal = (
    project: ProjectItem,
    trigger: HTMLButtonElement | null
  ) => {
    const idx = PROJECTS.findIndex((item) => item.id === project.id);
    if (idx === -1) return;
    lastTriggerRef.current = trigger;
    setActiveIndex(idx);
  };

  const handleCloseModal = () => {
    setActiveIndex(null);
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 30);
  };

  const handleStepProject = (direction: 'prev' | 'next') => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return direction === 'prev'
        ? (current - 1 + PROJECTS.length) % PROJECTS.length
        : (current + 1) % PROJECTS.length;
    });
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-[#2E3632] bg-[#181C1B] py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-10 md:px-14">
        <SectionHeader
          id="projects-heading"
          title="Projects"
          description="Selected engineering projects spanning machine learning digital twins, embedded computer vision, and industrial PLC cloud monitoring."
        />

        {/* Animated filter bar */}
        <Reveal delay={0.1}>
          <div
            role="tablist"
            aria-label="Filter projects"
            className="mb-10 flex flex-wrap items-center gap-2"
          >
            {FILTERS.map((item) => {
              const active = filter === item.key;
              return (
                <button
                  key={item.key}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(item.key)}
                  className={`min-h-[38px] rounded-md px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.06em] whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#D49B16] text-[#0A100E]'
                      : 'border border-[#343C38] bg-[#252B28] text-[#C2CBC6] hover:border-[#EAB839] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Responsive gallery grid with staggered scroll reveal */}
        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{opacity: 0, y: 22}}
                whileInView={{opacity: 1, y: 0}}
                exit={{opacity: 0, scale: 0.97}}
                viewport={{once: true, amount: 0.12}}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: EASE_OUT,
                }}
                className="flex flex-col rounded-md border border-[#343C38] bg-[#252B28] p-6 transition-colors hover:border-[#EAB839]/60"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[11px] font-medium text-[#EAB839]">
                    {project.category} · {project.timeframe}
                  </p>
                  <span className="font-mono text-xs font-semibold tabular-nums text-[#8F9E96]">
                    {project.number}
                  </span>
                </div>

                <div
                  aria-hidden="true"
                  className="mt-3 h-[2px] w-10 bg-[#EAB839]"
                />

                <h3 className="mt-4 text-lg font-bold leading-snug text-white">
                  {project.shortTitle}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#B0BDB6]">
                  {project.summary}
                </p>

                  <p className="mt-4 font-mono text-[11px] leading-relaxed text-[#C4CFC9]">
                    {project.technologies.slice(0, 5).join(' · ')}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#343C38] pt-4">
                    <button
                      type="button"
                      onClick={(e) => handleOpenModal(project, e.currentTarget)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-white transition-colors hover:text-[#EAB839]"
                    >
                      <span>Expand detailed case study</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-[#EAB839]"
                        aria-hidden="true"
                      />
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`GitHub repository for ${project.shortTitle}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#343C38] text-[#C2CBC6] transition-colors hover:border-[#EAB839] hover:text-[#EAB839]"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <ProjectCaseStudyModal
        project={activeProject}
        onClose={handleCloseModal}
        onSelectProject={handleStepProject}
        totalProjects={PROJECTS.length}
      />
    </section>
  );
}
