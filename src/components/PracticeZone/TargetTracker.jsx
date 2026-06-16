import React from 'react';
import { Target } from 'lucide-react';
import { cn } from '../../lib/utils';

export function TargetTracker({ mockTests }) {
  // Find highest scores per tier
  const tier1Mocks = mockTests.filter(t => t.tier === 'Tier 1');
  const tier2Mocks = mockTests.filter(t => t.tier === 'Tier 2');

  const highestTier1 = tier1Mocks.length > 0 ? Math.max(...tier1Mocks.map(t => Number(t.total))) : 0;
  const highestTier2 = tier2Mocks.length > 0 ? Math.max(...tier2Mocks.map(t => Number(t.total))) : 0;

  const targetTier1 = 160;
  const targetTier2 = 330;

  const progressTier1 = Math.min(100, Math.round((highestTier1 / targetTier1) * 100));
  const progressTier2 = Math.min(100, Math.round((highestTier2 / targetTier2) * 100));

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 dark:border-slate-800">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-xl bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400">
          <Target className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Target Tracker</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Your highest score vs Target</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Tier 1 Tracker */}
        <div>
          <div className="flex justify-between items-end mb-2">
            <div>
              <h4 className="font-bold text-slate-800 dark:text-slate-200">Tier 1 Target</h4>
              <span className="text-xs text-slate-500 dark:text-slate-400">Goal: 160+ / 200</span>
            </div>
            <div className="text-right">
              <span className="text-lg font-black text-indigo-600 dark:text-indigo-400">{highestTier1}</span>
              <span className="text-sm text-slate-400"> / {targetTier1}</span>
            </div>
          </div>
          <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-indigo-500 dark:bg-indigo-600 transition-all duration-1000 ease-out"
              style={{ width: `${progressTier1}%` }}
            />
          </div>
        </div>

        {/* Tier 2 Tracker */}
        <div>
          <div className="flex justify-between items-end mb-2">
            <div>
              <h4 className="font-bold text-slate-800 dark:text-slate-200">Tier 2 Target</h4>
              <span className="text-xs text-slate-500 dark:text-slate-400">Goal: 330+ / 390</span>
            </div>
            <div className="text-right">
              <span className="text-lg font-black text-purple-600 dark:text-purple-400">{highestTier2}</span>
              <span className="text-sm text-slate-400"> / {targetTier2}</span>
            </div>
          </div>
          <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-purple-500 dark:bg-purple-600 transition-all duration-1000 ease-out"
              style={{ width: `${progressTier2}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
