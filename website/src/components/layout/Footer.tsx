import Link from 'next/link';
import { navigation as navItems } from '@/data/navigation';
import { socialLinks } from '@/data/social';

export default function Footer() {
  const activeSocials = socialLinks.filter(link => link.url);

  return (
    <footer className="bg-[#0c0f0a] border-t border-[#283424] pt-16 pb-8 px-6 text-[#8f9e87]">
      <div className="engineering-line mb-12"></div>
      
      <div className="container-width mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        <div className="flex flex-col space-y-3">
          <Link href="/" className="font-headline font-bold text-lg tracking-[0.2em] text-[#ffffff] hover:text-[#9ec644] transition-colors flex items-center gap-2">
            <span className="w-2 h-2 bg-[#9ec644] rounded-[1px] inline-block shadow-[0_0_8px_rgba(158,198,68,0.8)]"></span>
            ROBONOVA
          </Link>
          <p className="text-sm font-sans text-[#c5d0bf]">Building Intelligent Machines.</p>
          <p className="text-xs font-mono text-[#8f9e87] pt-2">ROBOTICS + AI RESEARCH LAB</p>
        </div>
        
        <div className="flex flex-col space-y-3">
          <h3 className="text-[#ffffff] font-mono tracking-widest uppercase text-xs font-semibold">Navigation</h3>
          <ul className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link 
                  href={item.href}
                  className="text-xs font-mono text-[#c5d0bf] hover:text-[#9ec644] transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="flex flex-col space-y-3">
          <h3 className="text-[#ffffff] font-mono tracking-widest uppercase text-xs font-semibold">Connect</h3>
          <ul className="flex flex-col space-y-2">
            {activeSocials.map((social) => (
              <li key={social.platform}>
                <a 
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-[#c5d0bf] hover:text-[#9ec644] transition-colors inline-flex items-center space-x-1.5 group"
                >
                  <span>{social.platform}</span>
                  <svg className="w-3 h-3 text-[#9ec644] opacity-0 group-hover:opacity-100 transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      
      <div className="container-width mx-auto flex flex-col md:flex-row justify-between items-center text-xs font-mono text-[#8f9e87] space-y-4 md:space-y-0 pt-8 border-t border-[#283424]/60">
        <p>© 2026 RoboNova. All rights reserved.</p>
        <p>Built by robo.0x</p>
      </div>
    </footer>
  );
}
