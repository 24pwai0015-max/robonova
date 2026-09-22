'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navigation as navItems } from '@/data/navigation';
import MobileMenu from './MobileMenu';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 h-16 transition-all duration-200 border-b ${
          isScrolled 
            ? 'bg-[#0c0f0a]/90 backdrop-blur-md border-[#283424] shadow-lg shadow-black/40' 
            : 'bg-[#0c0f0a]/60 backdrop-blur-sm border-[#283424]/40'
        }`}
      >
        <div className="container-width mx-auto flex h-full items-center justify-between px-6">
          <Link 
            href="/" 
            className="font-headline font-bold text-lg tracking-[0.2em] text-[#ffffff] hover:text-[#9ec644] transition-colors flex items-center gap-2"
          >
            <span className="w-2 h-2 bg-[#9ec644] rounded-[1px] inline-block shadow-[0_0_8px_rgba(158,198,68,0.8)]"></span>
            ROBONOVA
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (pathname.startsWith(item.href) && item.href !== '/');
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-xs uppercase tracking-widest font-mono transition-colors ${
                    isActive 
                      ? 'text-[#9ec644] font-semibold border-b border-[#9ec644]/80 pb-0.5' 
                      : 'text-[#c5d0bf] hover:text-[#ffffff]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            className="md:hidden p-2 text-[#ffffff] hover:text-[#9ec644] transition-colors"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </header>

      <MobileMenu 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
      />
    </>
  );
}
