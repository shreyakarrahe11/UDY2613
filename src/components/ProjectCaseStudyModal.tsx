import {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Github,
  X,
} from 'lucide-react';
import type {CodeSnippet, ProjectItem} from '../data/portfolio';

type ModalTab = 'overview' | 'architecture' | 'code' | 'challenges';

const TABS: {id: ModalTab; label: string}[] = [
  {id: 'overview', label: 'Overview'},
  {id: 'architecture', label: 'Architecture'},
  {id: 'code', label: 'Code Snippets'},
  {id: 'challenges', label: 'Challenges'},
];

function CodeBlock({snippet}: {snippet: CodeSnippet}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-md border border-[#23352E] bg-[#0A100E]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#23352E] px-4 py-2.5">
        <div className="flex min-w-0 flex-wrap items-center gap-2 font-mono text-xs">
          <span className="font-medium text-white">{snippet.title}</span>
          <span aria-hidden="true" className="text-[#40554B]">
            ·
          </span>
          <span className="text-[#EAB839]">{snippet.filename}</span>
          <span aria-hidden="true" className="text-[#40554B]">
            ·
          </span>
          <span className="text-[#B0BDB6]">{snippet.language}</span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${snippet.filename} code snippet`}
          className="inline-flex min-h-[32px] items-center gap-1.5 rounded border border-[#23352E] bg-[#16211D] px-2.5 py-1 font-mono text-[11px] text-[#E3E7E4] whitespace-nowrap transition-colors hover:border-[#EAB839] hover:text-[#EAB839]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#EAB839]" aria-hidden="true" />
              <span className="text-[#EAB839]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <p className="border-b border-[#23352E]/80 bg-[#101815] px-4 py-2 text-xs leading-relaxed text-[#B0BDB6]">
        {snippet.caption}
      </p>

      <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-[#F4F5F2]">
        <code>{snippet.code}</code>
      </pre>
    </div>
  );
}

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (direction: 'prev' | 'next') => void;
  totalProjects: number;
}

export function ProjectCaseStudyModal({
  project,
  onClose,
  onSelectProject,
  totalProjects,
}: ProjectCaseStudyModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const scrollBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;
    setActiveTab('overview');
    scrollBodyRef.current?.scrollTo({top: 0});
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.2}}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-0 backdrop-blur-sm sm:p-6 md:p-10"
        >
          <motion.div
            initial={{opacity: 0, y: 18, scale: 0.985}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 12, scale: 0.99}}
            transition={{duration: 0.22, ease: [0.22, 1, 0.36, 1]}}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full max-h-[100dvh] w-full max-w-5xl flex-col overflow-hidden bg-[#121B18] text-[#F4F5F2] shadow-2xl sm:h-auto sm:max-h-[90vh] sm:rounded-lg sm:border sm:border-[#23352E]"
          >
            {/* Header */}
            <header className="flex shrink-0 items-start justify-between gap-4 border-b border-[#23352E] bg-[#0A100E] px-5 py-4 sm:px-8 sm:py-5">
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-[#EAB839]">
                  Project {project.number} · {project.category} · {project.timeframe}
                </p>
                <h2
                  id="case-study-modal-title"
                  className="headline-balance mt-1 text-lg font-bold leading-snug text-white sm:text-xl md:text-2xl"
                >
                  {project.title}
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study modal"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#23352E] bg-[#16211D] text-white transition-colors hover:border-[#EAB839] hover:text-[#EAB839]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </header>

            {/* Tabs */}
            <nav
              role="tablist"
              aria-label="Case study sections"
              className="flex shrink-0 gap-1 overflow-x-auto border-b border-[#23352E] bg-[#0E1513] px-5 sm:px-8"
            >
              {TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveTab(tab.id);
                      scrollBodyRef.current?.scrollTo({top: 0, behavior: 'smooth'});
                    }}
                    className={`relative min-h-[44px] px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? 'text-[#EAB839]'
                        : 'text-[#B0BDB6] hover:text-white'
                    }`}
                  >
                    {tab.label}
                    {isActive && (
                      <motion.span
                        layoutId="case-study-modal-tab"
                        transition={{duration: 0.2}}
                        className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#EAB839]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Body */}
            <div
              ref={scrollBodyRef}
              className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8"
            >
              <AnimatePresence mode="wait" initial={false}>
                {activeTab === 'overview' && (
                  <motion.div
                    key="overview"
                    initial={{opacity: 0, y: 6}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: -6}}
                    transition={{duration: 0.16}}
                    className="space-y-7"
                  >
                    <div>
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#EAB839]">
                        Measured Outcomes
                      </h3>
                      <div className="mt-3 divide-y divide-[#23352E] border-y border-[#23352E]">
                        {project.outcomes.map((outcome) => (
                          <div
                            key={outcome.label}
                            className="flex items-baseline justify-between gap-4 py-3"
                          >
                            <div>
                              <p className="text-xs font-semibold text-white">
                                {outcome.label}
                              </p>
                              <p className="text-[11px] text-[#B0BDB6]">
                                {outcome.detail}
                              </p>
                            </div>
                            <span className="shrink-0 font-mono text-sm font-bold tabular-nums text-[#EAB839]">
                              {outcome.value}
                            </span>
                          </div>
                        ))}
                      </div>
                      <p className="mt-4 font-mono text-xs text-[#C4CFC9]">
                        {project.technologies.join(' · ')}
                      </p>
                    </div>

                    <div className="grid gap-8 border-t border-[#23352E] pt-6 md:grid-cols-2">
                      <div>
                        <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#EAB839]">
                          Problem Context
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#B0BDB6]">
                          {project.caseStudy.context}
                        </p>

                        <h3 className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#EAB839]">
                          Engineering Approach
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#B0BDB6]">
                          {project.caseStudy.approach}
                        </p>
                      </div>

                      <div>
                        <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#EAB839]">
                          Implementation Highlights
                        </h3>
                        <ul className="mt-2 list-disc space-y-2 pl-4 text-sm leading-relaxed text-[#B0BDB6]">
                          {project.caseStudy.engineeringDetails.map((d) => (
                            <li key={d}>{d}</li>
                          ))}
                        </ul>

                        <h3 className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#EAB839]">
                          Outcome
                        </h3>
                        <p className="mt-2 text-sm font-medium leading-relaxed text-white">
                          {project.caseStudy.impact}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'architecture' && (
                  <motion.div
                    key="architecture"
                    initial={{opacity: 0, y: 6}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: -6}}
                    transition={{duration: 0.16}}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#EAB839]">
                        System Architecture Breakdown
                      </h3>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#B0BDB6]">
                        {project.caseStudy.architectureOverview}
                      </p>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                      {project.caseStudy.architecture.map((stage, idx) => (
                        <div
                          key={stage.step}
                          className="flex flex-col justify-between rounded-md border border-[#23352E] bg-[#16211D] p-5"
                        >
                          <div>
                            <div className="flex items-center justify-between font-mono text-[11px]">
                              <span className="font-semibold text-[#EAB839]">
                                {stage.step}
                              </span>
                              {idx < project.caseStudy.architecture.length - 1 && (
                                <ArrowRight
                                  aria-hidden="true"
                                  className="hidden h-3.5 w-3.5 text-[#B0BDB6] lg:inline-block"
                                />
                              )}
                            </div>
                            <h4 className="mt-2.5 text-base font-bold text-white">
                              {stage.title}
                            </h4>
                            <p className="font-mono text-[11px] text-[#6EE7B7]">
                              {stage.layer}
                            </p>
                            <p className="mt-2.5 text-xs leading-relaxed text-[#B0BDB6]">
                              {stage.summary}
                            </p>
                          </div>
                          <p className="mt-4 border-t border-[#23352E] pt-2.5 font-mono text-[11px] text-[#F4F5F2]">
                            {stage.components.join(' · ')}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'code' && (
                  <motion.div
                    key="code"
                    initial={{opacity: 0, y: 6}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: -6}}
                    transition={{duration: 0.16}}
                    className="space-y-5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#EAB839]">
                        Representative Code Snippets
                      </h3>
                      <span className="font-mono text-[11px] text-[#B0BDB6]">
                        Illustrative reference implementations matching project stack
                      </span>
                    </div>
                    {project.caseStudy.codeSnippets.map((snippet) => (
                      <CodeBlock key={snippet.id} snippet={snippet} />
                    ))}
                  </motion.div>
                )}

                {activeTab === 'challenges' && (
                  <motion.div
                    key="challenges"
                    initial={{opacity: 0, y: 6}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: -6}}
                    transition={{duration: 0.16}}
                    className="space-y-5"
                  >
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#EAB839]">
                      Technical Challenges Overcome
                    </h3>
                    <div className="divide-y divide-[#23352E] border-y border-[#23352E]">
                      {project.caseStudy.challenges.map((challenge, idx) => (
                        <article key={challenge.id} className="py-5">
                          <h4 className="text-base font-bold text-white">
                            <span className="mr-2 font-mono text-xs text-[#EAB839]">
                              0{idx + 1}
                            </span>
                            {challenge.title}
                          </h4>
                          <dl className="mt-3 grid gap-4 md:grid-cols-3">
                            <div>
                              <dt className="font-mono text-[11px] font-semibold text-[#B0BDB6]">
                                Problem
                              </dt>
                              <dd className="mt-1 text-sm leading-relaxed text-[#B0BDB6]">
                                {challenge.problem}
                              </dd>
                            </div>
                            <div>
                              <dt className="font-mono text-[11px] font-semibold text-[#B0BDB6]">
                                Resolution
                              </dt>
                              <dd className="mt-1 text-sm leading-relaxed text-[#F4F5F2]">
                                {challenge.resolution}
                              </dd>
                            </div>
                            <div>
                              <dt className="font-mono text-[11px] font-semibold text-[#6EE7B7]">
                                Outcome
                              </dt>
                              <dd className="mt-1 text-sm font-medium leading-relaxed text-white">
                                {challenge.result}
                              </dd>
                            </div>
                          </dl>
                        </article>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            <footer className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-t border-[#23352E] bg-[#0A100E] px-5 py-3.5 sm:px-8">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSelectProject('prev')}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#23352E] bg-[#16211D] px-3 text-xs font-semibold text-white hover:border-[#EAB839]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <span className="px-2 font-mono text-[11px] tabular-nums text-[#B0BDB6]">
                  {project.number} / 0{totalProjects}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectProject('next')}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#23352E] bg-[#16211D] px-3 text-xs font-semibold text-white hover:border-[#EAB839]"
                >
                  <span>Next</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center gap-4">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EAB839] hover:text-white"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[38px] items-center rounded-md bg-[#D49B16] px-4 text-xs font-semibold text-[#0A100E] hover:bg-[#EAB839]"
                >
                  Close
                </button>
              </div>
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
