import React from 'react';
import { Youtube, FileText, PenTool, Check } from 'lucide-react';
import { cn } from '../lib/utils';

export function TopicCard({ topic, isCompleted, onToggle }) {
  return (
    <div className={cn(
      "group relative bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border transition-all duration-300",
      isCompleted 
        ? "border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/30 dark:bg-emerald-900/10" 
        : "border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700/50 hover:shadow-md"
    )}>
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        
        {/* Topic Title & Status */}
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <button
            onClick={() => onToggle(topic.id)}
            className={cn(
              "w-6 h-6 rounded-md border-2 flex items-center justify-center shrink-0 transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900",
              isCompleted 
                ? "bg-emerald-500 border-emerald-500 text-white" 
                : "border-slate-300 dark:border-slate-600 hover:border-indigo-500 dark:hover:border-indigo-400"
            )}
            aria-label={`Mark ${topic.name} as ${isCompleted ? 'incomplete' : 'completed'}`}
          >
            {isCompleted && <Check className="w-4 h-4" strokeWidth={3} />}
          </button>
          
          <h3 className={cn(
            "text-base sm:text-lg font-semibold transition-colors duration-200",
            isCompleted ? "text-slate-500 dark:text-slate-400 line-through decoration-slate-300 dark:decoration-slate-600" : "text-slate-800 dark:text-slate-200"
          )}>
            {topic.name}
          </h3>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 pl-10 sm:pl-0 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0 hide-scrollbar">
          <a
            href={topic.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 hover:bg-red-100 dark:hover:bg-red-500/20 transition-colors whitespace-nowrap"
          >
            <Youtube className="w-4 h-4" />
            <span>YouTube</span>
          </a>
          
          <a
            href={topic.notes}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10 hover:bg-amber-100 dark:hover:bg-amber-500/20 transition-colors whitespace-nowrap"
          >
            <FileText className="w-4 h-4" />
            <span>Notes</span>
          </a>

          <a
            href={topic.pyq}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 transition-colors whitespace-nowrap"
          >
            <PenTool className="w-4 h-4" />
            <span>PYQ</span>
          </a>
        </div>

      </div>
    </div>
  );
}
