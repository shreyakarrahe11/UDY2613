import {motion} from 'framer-motion';
import {EASE_OUT} from './Reveal';

interface SectionHeaderProps {
  id: string;
  title: string;
  description?: string;
}

export function SectionHeader({id, title, description}: SectionHeaderProps) {
  return (
    <div className="mb-10">
      <motion.h2
        id={id}
        initial={{opacity: 0, y: 18}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.2}}
        transition={{duration: 0.45, ease: EASE_OUT}}
        className="text-[clamp(1.8rem,3.2vw,2.25rem)] font-bold tracking-[-0.02em] text-white"
      >
        {title}
      </motion.h2>
      <motion.div
        aria-hidden="true"
        initial={{scaleX: 0}}
        whileInView={{scaleX: 1}}
        viewport={{once: true, amount: 0.2}}
        transition={{duration: 0.45, delay: 0.1, ease: EASE_OUT}}
        className="mt-3 h-[3px] w-14 origin-left bg-[#EAB839]"
      />
      {description && (
        <motion.p
          initial={{opacity: 0, y: 14}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.48, delay: 0.18, ease: EASE_OUT}}
          className="mt-4 max-w-3xl text-[0.97rem] leading-relaxed text-[#B0BDB6]"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
