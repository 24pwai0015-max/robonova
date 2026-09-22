import { SectionHeader } from '@/components/ui/SectionHeader';
import { socialLinks } from '@/data/social';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export function FollowTheBuild() {
  const activeLinks = socialLinks.filter(link => link.url);
  
  return (
    <section className="section-padding container-width">
      <SectionHeader eyebrow="FOLLOW" title="Follow the Build" align="center" />
      
      <div className={`mt-12 mx-auto grid grid-cols-1 ${activeLinks.length <= 2 ? 'sm:grid-cols-2 max-w-2xl' : 'sm:grid-cols-3 max-w-4xl'} gap-4`}>
        {activeLinks.map(link => (
          <a key={link.platform} href={link.url} target="_blank" rel="noopener noreferrer" className="block outline-none">
            <Card className="p-6 flex items-center justify-between hover:border-accent/40 transition-colors group">
              <div>
                <h4 className="text-text-primary font-medium group-hover:text-accent transition-colors">{link.platform}</h4>
                <p className="text-sm text-text-secondary font-mono mt-1">{link.handle}</p>
              </div>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text-tertiary group-hover:text-accent group-hover:translate-x-1 transition-all">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </Card>
          </a>
        ))}
      </div>
      
      <div className="mt-12 text-center">
        <Button href="/connect" variant="ghost">MORE WAYS TO CONNECT</Button>
      </div>
    </section>
  );
}
