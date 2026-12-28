import {useEffect, useState} from 'react';
import {useReducedMotion} from 'framer-motion';

interface TypingTextProps {
  words: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
}

export function TypingText({
  words,
  typingSpeed = 85,
  deletingSpeed = 48,
  pauseMs = 1750,
}: TypingTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState(words[0] ?? '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || words.length === 0) {
      setDisplayText(words[0] ?? '');
      return;
    }

    const currentWord = words[wordIndex % words.length];
    let timeout: number;

    if (!isDeleting && displayText === currentWord) {
      timeout = window.setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
      return;
    } else {
      const nextLength = isDeleting
        ? displayText.length - 1
        : displayText.length + 1;
      timeout = window.setTimeout(
        () => setDisplayText(currentWord.slice(0, nextLength)),
        isDeleting ? deletingSpeed : typingSpeed
      );
    }

    return () => window.clearTimeout(timeout);
  }, [
    displayText,
    isDeleting,
    wordIndex,
    words,
    typingSpeed,
    deletingSpeed,
    pauseMs,
    prefersReducedMotion,
  ]);

  return (
    <span className="inline-flex items-baseline">
      <span className="border-b-[3px] border-[#EAB839] pb-1 text-white">
        {displayText}
      </span>
      {!prefersReducedMotion && (
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-[1.05em] w-[2.5px] translate-y-[0.12em] bg-[#EAB839] animate-pulse"
        />
      )}
    </span>
  );
}
