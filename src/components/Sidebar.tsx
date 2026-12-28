import {useEffect, useState} from 'react';
import {
  BookOpen,
  Briefcase,
  Code2,
  FileText,
  Github,
  Home,
  Linkedin,
  Mail,
  Menu,
  User,
  X,
} from 'lucide-react';
import {PROFILE} from '../data/portfolio';

export const SIDEBAR_LINKS = [
  {id: 'hero', label: 'Home', icon: Home},
  {id: 'about', label: 'About', icon: User},
  {id: 'skills', label: 'Skills', icon: Code2},
  {id: 'projects', label: 'Projects', icon: Briefcase},
  {id: 'research', label: 'Research', icon: BookOpen},
  {id: 'resume', label: 'Resume', icon: FileText},
  {id: 'contact', label: 'Contact', icon: Mail},
];

export function Sidebar() {
  const [activeId, setActiveId] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = SIDEBAR_LINKS.map((link) =>
      document.getElementById(link.id)
    ).filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {rootMargin: '-20% 0px -55% 0px', threshold: [0.05, 0.25, 0.5]}
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    setActiveId(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <>
      {/* Mobile / Tablet floating menu button */}
      <button
        type="button"
        onClick={() => setMobileOpen((prev) => !prev)}
        aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={mobileOpen}
        className="no-print fixed right-4 top-4 z-[60] inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#D49B16] text-[#0F1613] shadow-lg transition-transform duration-150 hover:scale-105 lg:hidden"
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/55 backdrop-blur-[1px] lg:hidden"
        />
      )}

      {/* Sticky side-by-side sidebar on desktop (never overlaps main content), slide-out drawer on mobile */}
      <aside
        aria-label="Primary profile navigation"
        className={`no-print fixed inset-y-0 left-0 z-50 flex h-screen w-[280px] shrink-0 flex-col overflow-y-auto border-r border-[#20302A] bg-[#0A100E] px-6 py-8 text-[#F4F5F2] transition-transform duration-300 ease-out lg:sticky lg:top-0 lg:z-30 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Profile Avatar & Name */}
        <div className="flex flex-col items-center text-center">
          <div className="h-[120px] w-[120px] shrink-0 overflow-hidden rounded-full border-[6px] border-[#20302A] bg-[#131E1A] shadow-md">
            <img
              src={PROFILE.portraitPath}
              alt="Uday Vaibhav Deshpande portrait"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-[50%_28%]"
            />
          </div>

          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('hero');
            }}
            className="mt-4 text-[18px] font-bold leading-snug tracking-tight text-white transition-colors hover:text-[#EAB839]"
          >
            {PROFILE.name}
          </a>

          {/* Social links row */}
          <div className="mt-4 flex items-center justify-center gap-2.5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#131E1A] text-[#E6EAE7] transition-colors hover:bg-[#D49B16] hover:text-[#0A100E]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#131E1A] text-[#E6EAE7] transition-colors hover:bg-[#D49B16] hover:text-[#0A100E]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Vertical Icon Navigation matching iPortfolio */}
        <nav className="mt-9 flex-1">
          <ul className="space-y-1.5">
            {SIDEBAR_LINKS.map((link) => {
              const Icon = link.icon;
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(link.id)}
                    className={`group flex w-full min-h-[44px] items-center gap-3.5 rounded-md px-3.5 py-2.5 text-left text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'text-white'
                        : 'text-[#A2AEA8] hover:text-white'
                    }`}
                  >
                    <Icon
                      className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                        isActive
                          ? 'text-[#EAB839]'
                          : 'text-[#7F8E86] group-hover:text-[#EAB839]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{link.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-6 border-t border-[#20302A] pt-4 text-center text-[11px] text-[#83918A]">
          <p>{PROFILE.location}</p>
        </div>
      </aside>
    </>
  );
}
