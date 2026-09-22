import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { TechTag } from '@/components/ui/TechTag';

export function LatestDevelopment() {
  return (
    <section className="section-padding container-width">
      <SectionHeader eyebrow="LATEST" title="Latest Development" align="left" />
      
      <Card className="mt-12 p-8 border-accent/30 bg-gradient-to-br from-bg-secondary to-bg-elevated relative overflow-hidden" accentBorder>
        {/* Background visual element */}
        <div className="absolute -right-20 -bottom-20 opacity-5 pointer-events-none">
          <svg width="400" height="400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <Badge variant="current">IN PROGRESS</Badge>
              <span className="text-text-tertiary text-sm font-mono">APP NOTE #04</span>
            </div>
            
            <h3 className="heading-lg text-text-primary mb-4">Week 2 Day 4: Electronic Components</h3>
            <p className="text-text-secondary text-lg leading-relaxed mb-6">
              Currently studying discrete semiconductor and passive electronic components including resistors, capacitors, diodes, and transistors for RoboNova's power distribution system.
            </p>
            
            <div className="flex flex-wrap gap-2">
              {['Resistors', 'Capacitors', 'Diodes', 'Transistors'].map(topic => (
                <TechTag key={topic} label={topic} />
              ))}
            </div>
          </div>
          
          <div className="w-full md:w-1/3 bg-bg-primary/50 border border-border p-6 rounded-lg font-mono text-sm text-text-secondary">
            <div className="text-accent mb-2">// CURRENT_FOCUS.md</div>
            <div>STATUS: Active Research</div>
            <div>TARGET: Power Regulation</div>
            <div className="mt-4 border-t border-border/50 pt-4">
              <div className="flex justify-between mb-1">
                <span>Comprehension</span>
                <span className="text-accent">65%</span>
              </div>
              <div className="w-full bg-bg-elevated h-1 rounded-full overflow-hidden">
                <div className="bg-accent h-full w-[65%] animate-pulse-glow"></div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}
