'use client';

import React, { useState, useEffect } from 'react';

const titles = [
  'Building Intelligent Machines.',
  'SENSE → THINK → ACT',
  'Autonomous Humanoid Robotics.',
  'Hardware + Embedded AI Systems.',
];

export function TypingHeader() {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFullText = titles[currentTitleIndex];
    let typingSpeed = isDeleting ? 35 : 75;

    if (!isDeleting && displayedText === currentFullText) {
      // Pause at end of text before deleting
      const timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2200);
      return () => clearTimeout(timeout);
    } else if (isDeleting && displayedText === '') {
      // Move to next title
      setIsDeleting(false);
      setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
      return;
    }

    const timer = setTimeout(() => {
      setDisplayedText((prev) =>
        isDeleting
          ? currentFullText.substring(0, prev.length - 1)
          : currentFullText.substring(0, prev.length + 1)
      );
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentTitleIndex]);

  return (
    <span className="inline-flex items-center text-[#c5d0bf] font-mono text-base md:text-xl font-medium min-h-[2rem]">
      <span className="text-[#9ec644] mr-2 font-bold">&gt;</span>
      <span className="text-[#ffffff]">{displayedText}</span>
      <span className="inline-block w-2.5 h-5 bg-[#9ec644] ml-1.5 animate-pulse rounded-[1px] shadow-[0_0_8px_rgba(158,198,68,0.7)]" />
    </span>
  );
}
