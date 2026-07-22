'use client';

import { motion } from 'framer-motion';
import { FeedTab } from '@/lib/types';
import { cn } from '@/lib/utils';

interface FeedTabsProps {
  tabs: { id: FeedTab; label: string; icon: string }[];
  active: FeedTab;
  onTabChange: (tab: FeedTab) => void;
}

export default function FeedTabs({ tabs, active, onTabChange }: FeedTabsProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none mb-6">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={cn(
            'flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all',
            active === tab.id
              ? 'bg-gradient-to-r from-violet-600/20 to-blue-600/20 border border-violet-500/30 text-violet-200'
              : 'bg-glass border border-glass-border text-surface-300 hover:text-white hover:bg-glass-hover'
          )}
        >
          <span>{tab.icon}</span>
          <span>{tab.label}</span>
        </button>
      ))}
    </div>
  );
}
