import { cn } from '../lib/utils';

interface AdPlaceholderProps {
  className?: string;
  size?: 'leaderboard' | 'sidebar' | 'content' | 'footer';
}

export const AdPlaceholder = ({ className, size = 'content' }: AdPlaceholderProps) => {
  const sizeClasses = {
    leaderboard: 'h-24 w-full max-w-4xl mx-auto',
    sidebar: 'h-64 w-full md:w-full',
    content: 'h-32 w-full my-8',
    footer: 'h-20 w-full'
  };

  return (
    <div className={cn(
      'bg-neutral-100 border border-neutral-200 flex items-center justify-center overflow-hidden rounded text-neutral-400 text-xs font-mono uppercase tracking-widest',
      sizeClasses[size],
      className
    )}>
      <div className="flex flex-col items-center gap-1">
        <span>Advertisement</span>
        <span className="opacity-50">{size}</span>
      </div>
    </div>
  );
};
