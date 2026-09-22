import Link from 'next/link';
import { Card } from '@/components/ui/Card';

interface SocialCardProps {
  platform: string;
  url: string;
  handle: string;
}

export function SocialCard({ platform, url, handle }: SocialCardProps) {
  const isComingSoon = !url;
  
  const descriptions: Record<string, string> = {
    'GitHub': 'Source code, documentation, and project files',
    'YouTube': 'Robotics build videos, circuit experiments, and hardware walkthroughs — uploads launching soon',
    'Instagram': 'Behind-the-scenes build process and updates',
    'LinkedIn': 'Professional profile and project updates',
    'TikTok': 'Short-form build videos and demos',
  };

  const description = descriptions[platform] || 'Connect with us on this platform';

  const cardContent = (
    <Card hover accentBorder className={`h-full flex flex-col justify-between ${isComingSoon ? 'opacity-60' : ''}`}>
      <div className="space-y-4">
        <div className="flex justify-between items-start gap-2">
          <div className="flex items-center gap-2">
            <h3 className="heading-md">{platform}</h3>
            {platform === 'YouTube' && (
              <span className="text-[10px] font-mono text-[#9ec644] bg-[#9ec644]/15 border border-[#9ec644]/30 px-2 py-0.5 rounded-[2px]">
                UPLOADS SOON
              </span>
            )}
          </div>
          {!isComingSoon ? (
            <svg
              className="w-5 h-5 text-accent-secondary shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          ) : (
            <span className="text-xs uppercase tracking-wider font-mono text-text-tertiary bg-bg-elevated px-2 py-1 rounded border border-border shrink-0">
              Coming Soon
            </span>
          )}
        </div>
        <p className="text-text-secondary text-sm">
          {description}
        </p>
      </div>
      <div className="mt-8 pt-4 border-t border-border/50">
        <span className="font-mono text-accent text-sm">
          {handle || 'TBA'}
        </span>
      </div>
    </Card>
  );

  if (isComingSoon) {
    return <div className="h-full">{cardContent}</div>;
  }

  return (
    <Link href={url} target="_blank" rel="noopener noreferrer" className="block h-full group">
      {cardContent}
    </Link>
  );
}
