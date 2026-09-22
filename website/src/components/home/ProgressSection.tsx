import { SectionHeader } from '@/components/ui/SectionHeader';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { journeyStages } from '@/data/journey';
import { Card } from '@/components/ui/Card';

export function ProgressSection() {
  const stages = journeyStages.slice(0, 5); // Mini timeline
  
  return (
    <section className="section-padding container-width">
      <SectionHeader eyebrow="PROGRESS" title="Current Progress" align="center" />
      
      <div className="mt-12 max-w-4xl mx-auto flex flex-col gap-4">
        {stages.map((stage) => (
          <Card key={stage.id} className="p-6 flex flex-col sm:flex-row sm:items-center gap-6 hover:bg-bg-elevated transition-colors">
            <div className="flex items-center gap-4 sm:w-1/4">
              <StatusIndicator status={stage.status} />
              <span className="font-mono text-sm text-text-secondary uppercase tracking-wider">{stage.id}</span>
            </div>
            <div className="sm:w-3/4">
              <h4 className="text-lg font-medium text-text-primary mb-1">{stage.title}</h4>
              <p className="text-sm text-text-secondary">{stage.description}</p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
