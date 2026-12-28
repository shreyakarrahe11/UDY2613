import {type MouseEvent, useState} from 'react';
import {motion} from 'framer-motion';
import {AlertCircle, Check, Download, FileText, Loader2} from 'lucide-react';
import {PROFILE} from '../data/portfolio';
import {EASE_OUT} from './Reveal';
import {SectionHeader} from './SectionHeader';

const DOWNLOAD_ENDPOINT = '/api/resume/download';
const DOWNLOAD_FILENAME = 'Uday_Vaibhav_Deshpande_Resume.pdf';

export function ResumeSection() {
  const [downloadState, setDownloadState] = useState<
    'idle' | 'downloading' | 'done' | 'error'
  >('idle');

  const handleDownload = async (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (downloadState === 'downloading') return;
    setDownloadState('downloading');

    try {
      const response = await fetch(DOWNLOAD_ENDPOINT);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = DOWNLOAD_FILENAME;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);

      setDownloadState('done');
      window.setTimeout(() => setDownloadState('idle'), 2600);
    } catch {
      setDownloadState('error');
      const fallback = document.createElement('a');
      fallback.href = PROFILE.resumeFilePath;
      fallback.download = DOWNLOAD_FILENAME;
      document.body.appendChild(fallback);
      fallback.click();
      document.body.removeChild(fallback);
    }
  };

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="border-t border-[#2E3632] bg-[#181C1B] py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-10 md:px-14">
        <SectionHeader
          id="resume-heading"
          title="Resume"
          description="Download the official PDF copy of my resume for full details on my education, internship experience, leadership roles, certifications, and research."
        />

        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.15}}
          transition={{duration: 0.45, ease: EASE_OUT}}
          className="flex flex-col items-start justify-between gap-5 rounded-md border border-[#343C38] bg-[#252B28] p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="flex items-center gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#181C1B] text-[#EAB839]">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-base font-bold text-white">
                {PROFILE.name} — Resume
              </h3>
              <p className="mt-0.5 font-mono text-xs text-[#B0BDB6]">
                {DOWNLOAD_FILENAME}
              </p>
            </div>
          </div>

          <a
            href={DOWNLOAD_ENDPOINT}
            download={DOWNLOAD_FILENAME}
            onClick={handleDownload}
            aria-busy={downloadState === 'downloading'}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-md bg-[#D49B16] px-6 py-2.5 text-sm font-semibold text-[#0A100E] whitespace-nowrap transition-colors hover:bg-[#EAB839]"
          >
            {downloadState === 'downloading' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Downloading...</span>
              </>
            ) : downloadState === 'done' ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Downloaded</span>
              </>
            ) : downloadState === 'error' ? (
              <>
                <AlertCircle className="h-4 w-4" aria-hidden="true" />
                <span>Retry Download</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </>
            )}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
