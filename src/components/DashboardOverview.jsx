import React from 'react';

export function DashboardOverview({ totalTopics, completedTopicsCount }) {
  const progressPercentage = totalTopics === 0 ? 0 : Math.round((completedTopicsCount / totalTopics) * 100);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 dark:border-slate-800 mb-8 transition-colors duration-300">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        
        <div className="space-y-4 text-center md:text-left flex-1">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100">
            Your Preparation Journey
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-lg">
            Track your SSC CGL Tier 1 + Tier 2 syllabus. Keep grinding, stay consistent, and monitor your daily progress here.
          </p>
          <div className="flex items-center justify-center md:justify-start gap-4 pt-2">
            <div className="px-4 py-2 bg-indigo-50 dark:bg-indigo-500/10 rounded-2xl border border-indigo-100 dark:border-indigo-500/20">
              <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
                {completedTopicsCount} / {totalTopics} Topics Completed
              </span>
            </div>
          </div>
        </div>

        <div className="relative w-40 h-40 flex items-center justify-center shrink-0">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle
              className="text-slate-100 dark:text-slate-800"
              strokeWidth="10"
              stroke="currentColor"
              fill="transparent"
              r="40"
              cx="50"
              cy="50"
            />
            <circle
              className="text-indigo-600 dark:text-indigo-500 transition-all duration-1000 ease-out"
              strokeWidth="10"
              strokeDasharray={40 * 2 * Math.PI}
              strokeDashoffset={40 * 2 * Math.PI - (progressPercentage / 100) * 40 * 2 * Math.PI}
              strokeLinecap="round"
              stroke="currentColor"
              fill="transparent"
              r="40"
              cx="50"
              cy="50"
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-slate-800 dark:text-slate-100">
              {progressPercentage}%
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-medium">
              Done
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
