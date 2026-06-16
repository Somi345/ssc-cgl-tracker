import React, { useState } from 'react';
import { tier1Papers, tier2Papers } from '../../data/practiceData';
import { FileText, Eye, Play } from 'lucide-react';
import { cn } from '../../lib/utils';

export function PYQSection() {
  const [activeTier, setActiveTier] = useState('Tier 1');

  const currentData = activeTier === 'Tier 1' ? tier1Papers : tier2Papers;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 dark:border-slate-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
            Previous Year Papers
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Solve last 10 years papers to understand the exam pattern.
          </p>
        </div>
        
        {/* Tier Switcher */}
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          {['Tier 1', 'Tier 2'].map(tier => (
            <button
              key={tier}
              onClick={() => setActiveTier(tier)}
              className={cn(
                "px-6 py-2 rounded-lg text-sm font-semibold transition-all duration-300",
                activeTier === tier 
                  ? "bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm" 
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              )}
            >
              {tier}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentData.map(item => (
            <div key={item.year} className="group p-5 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700/50 bg-slate-50 dark:bg-slate-800/50 transition-all">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold">
                    {item.year.slice(-2)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-100">SSC CGL {item.year}</h4>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">{activeTier}</span>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-2">
                <a href={item.qp} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-1.5 p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  <FileText className="w-4 h-4" />
                  <span className="text-[10px] sm:text-xs font-semibold">Question</span>
                </a>
                <a href={item.sol} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-1.5 p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  <Eye className="w-4 h-4" />
                  <span className="text-[10px] sm:text-xs font-semibold">Solution</span>
                </a>
                <a href={item.attempt} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-1.5 p-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-sm">
                  <Play className="w-4 h-4" />
                  <span className="text-[10px] sm:text-xs font-semibold">Attempt</span>
                </a>
              </div>
            </div>
        ))}
      </div>
    </div>
  );
}
