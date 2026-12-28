import {motion} from 'framer-motion';
import {ExternalLink} from 'lucide-react';
import {PUBLICATIONS} from '../data/portfolio';
import {EASE_OUT} from './Reveal';
import {SectionHeader} from './SectionHeader';

export function ResearchSection() {
  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="border-t border-[#2E3632] bg-[#1F2422] py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-10 md:px-14">
        <SectionHeader
          id="research-heading"
          title="Research"
          description="Peer-reviewed research distinguishing published conference work from ongoing journal review."
        />

        <div className="space-y-6">
          {PUBLICATIONS.map((pub, idx) => {
            const isPublished = pub.status === 'Published';
            return (
              <motion.article
                key={pub.index}
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.15}}
                transition={{
                  duration: 0.48,
                  delay: idx * 0.1,
                  ease: EASE_OUT,
                }}
                className="rounded-md border border-[#343C38] bg-[#252B28] p-6 transition-colors hover:border-[#EAB839]/60 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs font-semibold uppercase tracking-[0.06em] ${
                      isPublished ? 'text-[#6EE7B7]' : 'text-[#EAB839]'
                    }`}
                  >
                    {pub.status} · {pub.badge}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[#B0BDB6]">
                    {pub.year}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-bold leading-snug text-white">
                  {pub.title}
                </h3>

                {'url' in pub && pub.url ? (
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#EAB839] underline decoration-[#EAB839]/50 underline-offset-4 transition-colors hover:text-[#F4D06F] hover:decoration-[#F4D06F]"
                  >
                    <span>{pub.venue}</span>
                    <ExternalLink
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <p className="mt-1.5 text-sm font-medium text-[#EAB839]">
                    {pub.venue}
                  </p>
                )}

                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#B0BDB6]">
                  {pub.note}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
