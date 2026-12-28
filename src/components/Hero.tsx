import {motion} from 'framer-motion';
import {PROFILE, TYPED_ROLES} from '../data/portfolio';
import {TypingText} from './TypingText';

export function Hero() {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#181C1B]"
    >
      {/* Widescreen portrait background scoped exclusively to the Home/Hero section */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={PROFILE.backgroundPortraitPath}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-[74%_24%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(16, 20, 19, 0.72) 0%, rgba(16, 20, 19, 0.42) 48%, rgba(16, 20, 19, 0.16) 100%)',
          }}
        />
      </div>

      {/* Smooth bottom fade into the softer charcoal-black About section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#181C1B] via-[#181C1B]/50 to-transparent"
      />

      {/* Left-aligned Hero typography */}
      <div className="relative z-10 w-full px-8 py-24 sm:px-12 md:px-14 lg:px-16">
        <motion.div
          initial={{opacity: 0, y: 16}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.48, ease: [0.16, 1, 0.3, 1]}}
          className="max-w-xl"
        >
          <h1 className="headline-balance text-[clamp(2.35rem,5vw,4.15rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)]">
            {PROFILE.name}
          </h1>

          <p className="mt-4 text-[clamp(1.35rem,2.6vw,2rem)] font-medium text-[#F4F5F2] drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
            I&rsquo;m a <TypingText words={TYPED_ROLES} />
          </p>
        </motion.div>
      </div>
    </section>
  );
}
