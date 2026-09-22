import { currentStatus } from '@/data/status';
import { Card } from '@/components/ui/Card';
import { StatusIndicator } from '@/components/ui/StatusIndicator';

export function CurrentStatus() {
  return (
    <section className="section-padding container-width">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="flex flex-col items-center justify-center p-8 text-center" accentBorder>
          <div className="text-text-secondary font-mono text-sm mb-2 uppercase tracking-wider">Phase</div>
          <div className="text-4xl font-bold text-text-primary mb-2">{currentStatus.phase.number}</div>
          <div className="text-accent font-medium">{currentStatus.phase.name}</div>
        </Card>
        
        <Card className="flex flex-col items-center justify-center p-8 text-center" accentBorder>
          <div className="text-text-secondary font-mono text-sm mb-2 uppercase tracking-wider">Week</div>
          <div className="text-4xl font-bold text-text-primary mb-2">{currentStatus.week.number}</div>
          <div className="text-accent font-medium">{currentStatus.week.name}</div>
        </Card>
        
        <Card className="flex flex-col items-center justify-center p-8 text-center" accentBorder>
          <div className="text-text-secondary font-mono text-sm mb-2 uppercase tracking-wider">Current Focus</div>
          <div className="mt-4 mb-4">
            <StatusIndicator status="current" />
          </div>
          <div className="text-xl font-bold text-text-primary">{currentStatus.current}</div>
        </Card>
      </div>
    </section>
  );
}
