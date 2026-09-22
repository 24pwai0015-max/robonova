import { SectionHeader } from '@/components/ui/SectionHeader';
import { journeyStages } from '@/data/journey';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export function RoadmapPreview() {
  const stages = journeyStages.slice(0, 6);
  
  return (
    <section className="section-padding container-width">
      <SectionHeader eyebrow="ROADMAP" title="The Road Ahead" align="center" />
      
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stages.map(stage => (
          <Card key={stage.id} className="p-6 h-full">
            <div className="flex justify-between items-start mb-4">
              <span className="font-mono text-accent text-sm">{stage.id}</span>
              <div className={`w-2 h-2 rounded-full ${
                stage.status === 'completed' ? 'bg-status-completed' :
                stage.status === 'current' ? 'bg-status-current animate-pulse' :
                'bg-status-upcoming'
              }`} />
            </div>
            <h4 className="text-text-primary font-medium mb-2">{stage.title}</h4>
            <p className="text-sm text-text-secondary line-clamp-2">{stage.description}</p>
          </Card>
        ))}
      </div>
      
      <div className="mt-12 flex justify-center">
        <Button href="/journey" variant="secondary">VIEW FULL JOURNEY</Button>
      </div>
    </section>
  );
}
