'use client';

import { motion } from 'framer-motion';
import { AlgorithmicAnalysis as AlgorithmicAnalysisType } from '@/lib/types';
import GlassCard from '@/components/ui/GlassCard';

interface AlgorithmicAnalysisProps {
  analysis: AlgorithmicAnalysisType;
}

function ScoreRing({ label, score }: { label: string; score: number }) {
  const color = score >= 85 ? '#22c55e' : score >= 70 ? '#eab308' : '#ef4444';
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative w-16 h-16">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
          <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="2.5" />
          <circle
            cx="18" cy="18" r="15.5" fill="none"
            stroke={color} strokeWidth="2.5" strokeLinecap="round"
            strokeDasharray={`${score * 0.97} 100`}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-bold" style={{ color }}>{score}</span>
        </div>
      </div>
      <span className="text-xs text-surface-400">{label}</span>
    </div>
  );
}

export default function AlgorithmicAnalysisBlock({ analysis }: AlgorithmicAnalysisProps) {
  return (
    <GlassCard className="p-6">
      <div className="flex items-center gap-2 mb-6">
        <span className="text-xl">📊</span>
        <h3 className="text-lg font-semibold text-white">Algorithmic Analysis</h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8">
        <ScoreRing label="Complexity" score={analysis.complexityScore} />
        <ScoreRing label="Innovation" score={analysis.innovationScore} />
        <ScoreRing label="UI Score" score={analysis.uiScore} />
        <ScoreRing label="Code Quality" score={analysis.codeQuality} />
      </div>

      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-semibold text-white mb-1">Summary</h4>
          <p className="text-sm text-surface-300 leading-relaxed">{analysis.summary}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-1">Architecture</h4>
          <p className="text-sm text-surface-300 leading-relaxed">{analysis.architecture}</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <h4 className="text-sm font-semibold text-white mb-2">Performance Suggestions</h4>
            <ul className="space-y-1">
              {analysis.performanceSuggestions.map((s, i) => (
                <li key={i} className="text-sm text-surface-400 flex items-start gap-2">
                  <span className="text-violet-400 mt-0.5">•</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-2">Security Suggestions</h4>
            <ul className="space-y-1">
              {analysis.securitySuggestions.map((s, i) => (
                <li key={i} className="text-sm text-surface-400 flex items-start gap-2">
                  <span className="text-amber-400 mt-0.5">•</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 pt-4 border-t border-glass-border">
          <div>
            <p className="text-xs text-surface-500 mb-1">Learning Difficulty</p>
            <p className="text-sm text-surface-200">{analysis.learningDifficulty}</p>
          </div>
          <div>
            <p className="text-xs text-surface-500 mb-1">Time to Build</p>
            <p className="text-sm text-surface-200">{analysis.timeToBuild}</p>
          </div>
          <div>
            <p className="text-xs text-surface-500 mb-1">Business Potential</p>
            <p className="text-sm text-surface-200">{analysis.businessPotential}</p>
          </div>
        </div>

        <div className="pt-4 border-t border-glass-border">
          <h4 className="text-sm font-semibold text-white mb-2">Monetization Ideas</h4>
          <div className="flex flex-wrap gap-2">
            {analysis.monetization.map((m, i) => (
              <span key={i} className="px-3 py-1 rounded-full text-xs bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
