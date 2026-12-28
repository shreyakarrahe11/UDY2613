import {motion} from 'framer-motion';
import {SKILL_CATEGORIES} from '../data/portfolio';
import {EASE_OUT} from './Reveal';
import {SectionHeader} from './SectionHeader';

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-[#2E3632] bg-[#1F2422] py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-10 md:px-14">
        <SectionHeader
          id="skills-heading"
          title="Skills"
          description="Organized technical capabilities verified directly across coursework, internships, research, and full-stack MERN development."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.article
              key={category.id}
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.12}}
              transition={{
                duration: 0.44,
                delay: idx * 0.06,
                ease: EASE_OUT,
              }}
              className={`rounded-md border border-[#343C38] bg-[#252B28] p-6 transition-colors hover:border-[#EAB839]/60 ${
                category.id === 'fundamentals' ? 'md:col-span-2' : ''
              }`}
            >
              <div className="flex items-baseline justify-between gap-2 border-b border-[#343C38] pb-3">
                <h3 className="text-base font-bold text-white">
                  {category.name}
                </h3>
                <span className="font-mono text-[11px] font-medium text-[#EAB839]">
                  {category.items.length} skills
                </span>
              </div>

              <motion.div
                aria-hidden="true"
                initial={{scaleX: 0}}
                whileInView={{scaleX: 1}}
                viewport={{once: true, amount: 0.12}}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06 + 0.12,
                  ease: EASE_OUT,
                }}
                className="h-[2px] w-12 origin-left bg-[#EAB839]"
              />

              <p className="mt-3 text-xs leading-relaxed text-[#B0BDB6]">
                {category.description}
              </p>

              <p className="mt-4 font-mono text-[13px] leading-relaxed text-[#F4F5F2]">
                {category.items.join(' · ')}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
