import {motion} from 'framer-motion';
import {Award, BookOpen, ChevronRight, GraduationCap, Users} from 'lucide-react';
import {ABOUT_FACTS, PROFILE} from '../data/portfolio';
import {EASE_OUT, Reveal} from './Reveal';
import {SectionHeader} from './SectionHeader';

const ABOUT_PHOTO = '/assets/aistudio/uday_38b385c4.jpg';

const PROFILE_ROWS_LEFT = [
  {label: 'Degree', value: 'B.Tech CSE (IoT), 2023–2027'},
  {label: 'College', value: 'G.H. Raisoni College of Engineering, Nagpur'},
  {label: 'CGPA', value: '9.78'},
  {label: 'GATE 2026', value: 'Computer Science Qualified'},
];

const PROFILE_ROWS_RIGHT = [
  {label: 'Phone', value: PROFILE.phone},
  {label: 'Email', value: PROFILE.email},
  {label: 'City', value: PROFILE.location},
  {label: 'Research', value: 'IEEE ICDT 2025 (Scopus-indexed)'},
];

const FACT_ICONS = [GraduationCap, Award, BookOpen, Users];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-[#2E3632] bg-[#181C1B] py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-10 md:px-14">
        <SectionHeader
          id="about-heading"
          title="About"
          description={PROFILE.summary}
        />

        {/* Classic two-column About layout matching reference: photo on left, bio + 2-column details on right */}
        <div className="grid gap-10 md:grid-cols-[minmax(0,270px)_minmax(0,1fr)] md:items-start lg:grid-cols-[minmax(0,250px)_minmax(0,1fr)] xl:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.5, ease: EASE_OUT}}
            className="w-full max-w-[340px] overflow-hidden rounded-sm border border-[#343C38] bg-[#252B28] shadow-md"
          >
            <img
              src={ABOUT_PHOTO}
              alt="Uday Vaibhav Deshpande"
              referrerPolicy="no-referrer"
              className="aspect-[10/11] w-full object-cover object-top"
            />
          </motion.div>

          <div className="min-w-0">
            <Reveal delay={0.06}>
              <h3 className="text-2xl font-bold tracking-tight text-white">
                Software Developer &amp; Full Stack Engineer.
              </h3>
              <p className="mt-3 text-[0.96rem] italic leading-relaxed text-[#B0BDB6]">
                I specialize in turning complex engineering problems into
                reliable, well-structured software — spanning MERN full-stack
                applications, RESTful APIs, industrial PLC cloud integration,
                and real-time computer vision systems.
              </p>
            </Reveal>

            {/* Two-column details list staggered one by one */}
            <div className="mt-7 grid gap-x-8 gap-y-3.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <ul className="space-y-3.5 text-sm text-[#F4F5F2]">
                {PROFILE_ROWS_LEFT.map((row, idx) => (
                  <motion.li
                    key={row.label}
                    initial={{opacity: 0, x: -12}}
                    whileInView={{opacity: 1, x: 0}}
                    viewport={{once: true, amount: 0.15}}
                    transition={{
                      duration: 0.4,
                      delay: 0.06 * idx,
                      ease: EASE_OUT,
                    }}
                    className="flex items-start gap-2.5"
                  >
                    <ChevronRight
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#EAB839]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-white">
                        {row.label}:
                      </strong>{' '}
                      <span className="text-[#C4CFC9]">{row.value}</span>
                    </span>
                  </motion.li>
                ))}
              </ul>

              <ul className="space-y-3.5 text-sm text-[#F4F5F2]">
                {PROFILE_ROWS_RIGHT.map((row, idx) => (
                  <motion.li
                    key={row.label}
                    initial={{opacity: 0, x: -12}}
                    whileInView={{opacity: 1, x: 0}}
                    viewport={{once: true, amount: 0.15}}
                    transition={{
                      duration: 0.4,
                      delay: 0.06 * (idx + 2),
                      ease: EASE_OUT,
                    }}
                    className="flex items-start gap-2.5"
                  >
                    <ChevronRight
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#EAB839]"
                      aria-hidden="true"
                    />
                    <span className="break-words">
                      <strong className="font-semibold text-white">
                        {row.label}:
                      </strong>{' '}
                      <span className="text-[#C4CFC9]">{row.value}</span>
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <Reveal delay={0.14}>
              <p className="mt-7 text-[0.95rem] leading-relaxed text-[#B0BDB6]">
                Alongside academics and research, I lead the IEEE CIS Student
                Branch Chapter (25-member team, 5+ AI/ML events, 100+
                participants) and served as Sergeant at Arms for Raisoni
                Institute&rsquo;s Brio Toastmasters Club.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Classic Stats Strip with Icons & Staggered Reveal */}
        <div className="mt-14 grid grid-cols-1 gap-7 border-t border-[#343C38] pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_FACTS.map((fact, idx) => {
            const Icon = FACT_ICONS[idx % FACT_ICONS.length];
            return (
              <motion.div
                key={fact.label}
                initial={{opacity: 0, y: 18}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.15}}
                transition={{duration: 0.45, delay: idx * 0.09, ease: EASE_OUT}}
                className="flex items-start gap-3.5"
              >
                <Icon
                  className="mt-1 h-8 w-8 shrink-0 text-[#EAB839]"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="font-mono text-2xl font-bold tabular-nums text-white sm:text-[1.7rem]">
                    {fact.value}
                  </p>
                  <p className="mt-0.5 text-sm text-[#B0BDB6]">{fact.label}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
