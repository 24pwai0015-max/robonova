import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { TechTag } from '@/components/ui/TechTag';
import { techStack as techCategories } from '@/data/techStack';

export function TechStackSection() {
  return (
    <section className="section-padding container-width">
      <SectionHeader eyebrow="TECHNOLOGY" title="Technology Stack" align="center" />
      
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {techCategories.map((cat, i) => (
          <Card key={i} className="p-6 flex flex-col h-full bg-bg-secondary/40">
            <h3 className="text-accent font-mono text-sm uppercase tracking-wider mb-4 pb-2 border-b border-border/50">
              {cat.category}
            </h3>
            <div className="flex flex-wrap gap-2 mt-auto">
              {cat.items.map((item, j) => (
                <TechTag key={j} label={item.name} />
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
