import { siteConfig } from '@/data/site';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';

export function ContactSection() {
  return (
    <section className="section-padding container-width relative">
      <div className="engineering-line mb-12"></div>
      
      <div className="max-w-2xl mx-auto text-center space-y-8">
        <SectionHeader 
          eyebrow="GET IN TOUCH"
          title="Interested in RoboNova?"
          description="Have questions about the project? Want to collaborate or contribute to the open-source codebase?"
          align="center"
        />
        
        <div className="glass-card p-8 flex flex-col items-center justify-center space-y-6">
          <p className="text-text-primary text-lg">
            Currently, the best way to interact with the project is through GitHub.
          </p>
          
          <Button href={siteConfig.github} variant="primary" size="lg">
            Visit GitHub Repository
          </Button>
          
          <p className="text-text-tertiary text-sm font-mono mt-4">
            * More contact methods coming soon.
          </p>
        </div>
      </div>
    </section>
  );
}
