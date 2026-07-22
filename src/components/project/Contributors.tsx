import GlassCard from '@/components/ui/GlassCard';
import { Contributor } from '@/lib/types';

interface ContributorsProps {
  contributors: Contributor[];
}

export default function Contributors({ contributors }: ContributorsProps) {
  if (contributors.length === 0) {
    return null;
  }

  return (
    <GlassCard className="p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Contributors</h3>
      <div className="space-y-3">
        {contributors.map((contributor, i) => (
          <div key={contributor.id} className="flex items-center gap-3 p-3 rounded-xl bg-glass border border-glass-border">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white font-bold">
              {contributor.name.charAt(0)}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-white">{contributor.name}</p>
              <p className="text-xs text-surface-400">{contributor.role}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-violet-400">{contributor.contributions}</p>
              <p className="text-xs text-surface-500">contributions</p>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
