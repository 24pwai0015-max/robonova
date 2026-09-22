import { Metadata } from 'next';
import { socialLinks } from '@/data/social';
import { siteConfig } from '@/data/site';
import { GridBackground } from '@/components/ui/GridBackground';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { SocialCard } from '@/components/connect/SocialCard';
import { ContactSection } from '@/components/connect/ContactSection';

export const metadata: Metadata = {
  title: `Connect — ${siteConfig.name}`,
  description: `Follow the ${siteConfig.name} journey. Connect with ${siteConfig.identity} across platforms.`,
};

export default function ConnectPage() {
  const socialLinksArray = Object.values(socialLinks);

  return (
    <div className="min-h-screen pt-24 pb-12 flex flex-col items-center relative overflow-hidden">
      <GridBackground />
      
      <main className="container-width w-full animate-fade-in flex-1 z-10 relative">
        
        {/* Hero Section */}
        <section className="py-16 md:py-24 max-w-4xl">
          <SectionHeader 
            eyebrow="CONNECT"
            title="Connect"
            description={`Follow the ${siteConfig.name} journey. Connect with ${siteConfig.identity} across platforms.`}
            align="left"
          />
        </section>

        {/* Social Cards Grid */}
        <section className="mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {socialLinksArray.map((link) => (
              <SocialCard 
                key={link.platform}
                platform={link.platform}
                url={link.url}
                handle={link.handle}
              />
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <ContactSection />
        
        {/* CTA back to home */}
        <div className="mt-16 flex justify-center pb-16">
          <Button href="/" variant="ghost">
            ← Back to Home
          </Button>
        </div>
        
      </main>
    </div>
  );
}
