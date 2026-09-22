import React from 'react';
import { Card } from '@/components/ui/Card';
import { TechTag } from '@/components/ui/TechTag';
import { robotSpecs } from '@/data/robot';

export function ComponentSections() {
  const { components } = robotSpecs;
  const categories = Object.values(components);

  return (
    <section className="section-padding container-width">
      <div className="text-center mb-16 animate-slide-up">
        <h2 className="heading-lg mb-4 text-primary">Technical Components</h2>
        <p className="text-secondary max-w-2xl mx-auto">
          A breakdown of the hardware and software modules powering RoboNova.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category, index) => (
          <div key={category.title} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
            <Card hover className="h-full p-6">
              <div className="flex flex-col h-full">
                <h3 className="font-mono text-accent text-lg mb-4 uppercase">{category.title}</h3>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {category.items.map((item) => (
                    <TechTag key={item} label={item} />
                  ))}
                </div>
              </div>
            </Card>
          </div>
        ))}
      </div>
    </section>
  );
}
