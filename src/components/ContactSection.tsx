import {motion} from 'framer-motion';
import {Github, Linkedin, Mail, MapPin, Phone} from 'lucide-react';
import {PROFILE} from '../data/portfolio';
import {EASE_OUT} from './Reveal';
import {SectionHeader} from './SectionHeader';

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[#2E3632] bg-[#1F2422] py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-10 md:px-14">
        <SectionHeader
          id="contact-heading"
          title="Contact"
          description="Open to software engineering, full-stack MERN development internships, research collaborations, and interesting technical projects."
        />

        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.12}}
          transition={{duration: 0.45, ease: EASE_OUT}}
          className="rounded-md border border-[#343C38] bg-[#252B28] p-6 sm:p-8"
        >
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <li className="flex items-start gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#181C1B] text-[#EAB839]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-white">Location</h3>
                <p className="mt-0.5 text-sm text-[#B0BDB6]">
                  {PROFILE.location}
                </p>
              </div>
            </li>

            <li className="flex items-start gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#181C1B] text-[#EAB839]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-white">Email</h3>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="mt-0.5 block break-all text-sm text-[#B0BDB6] transition-colors hover:text-[#EAB839]"
                >
                  {PROFILE.email}
                </a>
              </div>
            </li>

            <li className="flex items-start gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#181C1B] text-[#EAB839]">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-white">Phone</h3>
                <a
                  href={`tel:${PROFILE.phone.replaceAll(/\s+/g, '')}`}
                  className="mt-0.5 block text-sm text-[#B0BDB6] transition-colors hover:text-[#EAB839]"
                >
                  {PROFILE.phone}
                </a>
              </div>
            </li>
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#343C38] pt-5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-2 rounded-md border border-[#343C38] bg-[#181C1B] px-4 text-xs font-semibold text-white transition-colors hover:border-[#EAB839] hover:text-[#EAB839]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-2 rounded-md border border-[#343C38] bg-[#181C1B] px-4 text-xs font-semibold text-white transition-colors hover:border-[#EAB839] hover:text-[#EAB839]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
