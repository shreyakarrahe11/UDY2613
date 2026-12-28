import {ArrowLeft} from 'lucide-react';
import {Link} from 'react-router-dom';

export function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0E1513] px-6 py-24">
      <div className="max-w-md rounded-lg border border-[#23352E] bg-[#16211D] p-10 text-center shadow-sm">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#EAB839]">
          Error 404
        </p>
        <h1 className="headline-balance mt-3 text-3xl font-bold tracking-tight text-white">
          Page not found.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#B0BDB6]">
          The route you requested does not exist on this portfolio. Return to the main
          page to explore projects, resume, and research.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#D49B16] px-6 py-2.5 text-sm font-semibold text-[#0A100E] transition-colors hover:bg-[#EAB839]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return Home</span>
        </Link>
      </div>
    </main>
  );
}
