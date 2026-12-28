import {ArrowUp} from 'lucide-react';
import {PROFILE} from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-[#2E3632] bg-[#141817]">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-center sm:flex-row sm:px-10 md:px-14">
        <p className="text-xs text-[#B0BDB6]">
          © {year}{' '}
          <strong className="font-semibold text-white">{PROFILE.name}</strong>.
          All rights reserved.
        </p>

        <button
          type="button"
          onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
          aria-label="Scroll back to top"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#D49B16] text-[#0A100E] transition-colors hover:bg-[#EAB839]"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
