'use client';

import { motion } from 'framer-motion';
import GlassCard from '@/components/ui/GlassCard';

interface TechStackProps {
  technologies: string[];
}

const techColors: Record<string, string> = {
  'React': '#61DAFB',
  'TypeScript': '#3178C6',
  'JavaScript': '#F7DF1E',
  'Python': '#3776AB',
  'Rust': '#DEA584',
  'Go': '#00ADD8',
  'Flutter': '#02569B',
  'Dart': '#0175C2',
  'Next.js': '#000000',
  'Node.js': '#339933',
  'PyTorch': '#EE4C2C',
  'TensorFlow': '#FF6F00',
  'Three.js': '#000000',
  'WebGL': '#990000',
  'Docker': '#2496ED',
  'Kubernetes': '#326CE5',
  'PostgreSQL': '#4169E1',
  'Redis': '#FF4438',
  'Tailwind CSS': '#06B6D4',
  'Figma': '#F24E1E',
  'Storybook': '#FF4785',
  'Firebase': '#FFCA28',
  'D3.js': '#F9A03C',
  'WebSocket': '#000000',
  'WebAssembly': '#654FF0',
  'Stripe': '#008CDD',
  'Prisma': '#2D3748',
  'TRPC': '#2596BE',
  'Radix UI': '#000000',
};

export default function TechStack({ technologies }: TechStackProps) {
  return (
    <GlassCard className="p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Tech Stack</h3>
      <div className="flex flex-wrap gap-3">
        {technologies.map((tech, i) => (
          <motion.div
            key={tech}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-glass border border-glass-border hover:border-glass-border-hover transition-all group cursor-default"
          >
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: techColors[tech] || '#7a849a' }}
            />
            <span className="text-sm text-surface-200 group-hover:text-white transition-colors">{tech}</span>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
}
