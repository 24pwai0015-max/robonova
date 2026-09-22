import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';

const visionSteps = [
  { id: 'sense', title: 'SENSE', desc: 'Gather data from environment' },
  { id: 'understand', title: 'UNDERSTAND', desc: 'Process raw sensor data' },
  { id: 'think', title: 'THINK', desc: 'Apply logic and reasoning' },
  { id: 'decide', title: 'DECIDE', desc: 'Formulate action plan' },
  { id: 'act', title: 'ACT', desc: 'Execute physical movement' },
  { id: 'learn', title: 'LEARN', desc: 'Improve from experience' },
];

export function VisionSection() {
  return (
    <section className="section-padding container-width relative">
      <SectionHeader eyebrow="VISION" title="The Vision" align="center" />
      
      <div className="mt-16 relative">
        {/* Connecting line desktop */}
        <div className="hidden lg:block absolute top-1/2 left-0 w-full h-px bg-border-accent -translate-y-1/2 z-0"></div>
        {/* Connecting line mobile */}
        <div className="block lg:hidden absolute top-0 bottom-0 left-8 w-px bg-border-accent z-0"></div>
        
        <div className="flex flex-col lg:flex-row justify-between gap-6 relative z-10">
          {visionSteps.map((step, i) => (
            <div key={step.id} className="flex-1 flex flex-row lg:flex-col items-center gap-4 lg:gap-6">
              <div className="w-16 h-16 shrink-0 rounded-full bg-bg-elevated border border-accent/40 flex items-center justify-center text-accent font-mono font-bold shadow-[0_0_15px_rgba(0,212,255,0.15)] bg-bg-primary z-10">
                0{i + 1}
              </div>
              <Card className="flex-1 lg:w-full p-4 text-center bg-bg-secondary/80 backdrop-blur-sm border-border-accent/20 hover:border-accent/40 transition-colors">
                <h4 className="font-mono text-text-primary mb-2">{step.title}</h4>
                <p className="text-xs text-text-secondary">{step.desc}</p>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
