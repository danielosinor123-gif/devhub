'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { communities } from '@/lib/data';

const topCommunities = communities.slice(0, 8);

export default function Sidebar() {
  return (
    <aside className="hidden lg:block w-64 flex-shrink-0">
      <div className="sticky top-20 space-y-6">
        <div className="glass-card p-4">
          <h3 className="text-xs font-semibold text-surface-400 uppercase tracking-wider mb-3">Communities</h3>
          <div className="space-y-0.5">
            {topCommunities.map((community, i) => (
              <Link
                key={community.id}
                href={`/community/${community.id}`}
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-surface-300 hover:text-white hover:bg-glass-hover transition-all group"
              >
                <span className="text-lg">{community.icon}</span>
                <span className="flex-1">{community.name}</span>
                <span className="text-xs text-surface-500">{community.members.toLocaleString()}</span>
              </Link>
            ))}
          </div>
          <Link
            href="/discover"
            className="block mt-3 px-3 py-2 text-sm text-violet-400 hover:text-violet-300 transition-colors"
          >
            View all communities →
          </Link>
        </div>

        <div className="glass-card p-4">
          <h3 className="text-xs font-semibold text-surface-400 uppercase tracking-wider mb-3">Trending Tags</h3>
          <div className="flex flex-wrap gap-2">
            {['react', 'typescript', 'python', 'ai', 'nextjs', 'rust', 'flutter', 'game-dev', 'webgl', 'saas'].map(tag => (
              <Link
                key={tag}
                href={`/search?q=${tag}`}
                className="px-3 py-1 rounded-full text-xs bg-glass border border-glass-border text-surface-300 hover:text-white hover:bg-glass-hover transition-all"
              >
                #{tag}
              </Link>
            ))}
          </div>
        </div>

        <div className="glass-card p-4">
          <h3 className="text-xs font-semibold text-surface-400 uppercase tracking-wider mb-3">Leaderboard</h3>
          <div className="space-y-2">
            {[
              { name: 'Elena Voss', xp: 15100, avatar: 'E' },
              { name: 'Alex Chen', xp: 12500, avatar: 'A' },
              { name: 'Niko Petrov', xp: 11200, avatar: 'N' },
              { name: 'Rachel Kim', xp: 9800, avatar: 'R' },
              { name: 'Maya Johnson', xp: 8900, avatar: 'M' },
            ].map((user, i) => (
              <div key={user.name} className="flex items-center gap-3 px-2 py-1.5 rounded-lg hover:bg-glass-hover transition-all">
                <span className="w-5 text-xs font-bold text-surface-500">#{i + 1}</span>
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">
                  {user.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-surface-200 truncate">{user.name}</p>
                  <p className="text-xs text-surface-500">{user.xp.toLocaleString()} XP</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
