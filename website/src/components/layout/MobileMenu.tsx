'use client';

import Link from 'next/link';
import { navigation as navItems } from '@/data/navigation';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex animate-fade-in flex-col bg-[#0c0f0a]/95 backdrop-blur-lg">
      <div className="flex h-16 items-center justify-end px-6 border-b border-[#283424]">
        <button
          onClick={onClose}
          className="text-[#f2f5ef] hover:text-[#9ec644] transition-colors p-2"
          aria-label="Close menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
      <nav className="flex flex-1 flex-col items-center justify-center space-y-8 p-6">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="text-2xl font-medium tracking-wider text-[#f2f5ef] hover:text-[#9ec644] transition-colors uppercase animate-slide-up"
            onClick={onClose}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
