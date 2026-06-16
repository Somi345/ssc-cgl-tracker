import React, { useRef } from 'react';
import { Moon, Sun, BookMarked, Target, BookOpen, Clock, AlertTriangle, Download, Upload } from 'lucide-react';
import { cn } from '../lib/utils';
import { useBackup } from '../hooks/useAppHooks';

export function Navbar({ theme, toggleTheme, currentTab, setCurrentTab }) {
  const { exportData, importData } = useBackup();
  const fileInputRef = useRef(null);

  const tabs = [
    { id: 'syllabus', label: 'Syllabus', icon: BookOpen },
    { id: 'practice', label: 'Practice Zone', icon: Target },
    { id: 'revisions', label: 'Revisions', icon: Clock },
    { id: 'mistakes', label: 'Mistakes', icon: AlertTriangle },
    { id: 'guide', label: 'Exam Guide', icon: BookMarked },
  ];

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-xl bg-white/80 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo area */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="bg-indigo-600 p-2 rounded-xl hidden md:block">
            <BookMarked className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-lg sm:text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-500 dark:from-indigo-400 dark:to-violet-400 hidden sm:block">
            SSC CGL
          </h1>
        </div>

        {/* Navigation Tabs (Scrollable on Mobile) */}
        <div className="flex-1 overflow-x-auto hide-scrollbar mx-2">
          <div className="flex items-center gap-1 sm:gap-2 bg-slate-100 dark:bg-slate-900 p-1 rounded-2xl w-max mx-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCurrentTab(tab.id)}
                className={cn(
                  "flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap",
                  currentTab === tab.id
                    ? "bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                )}
              >
                <tab.icon className="w-4 h-4 hidden sm:block" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Actions Area */}
        <div className="flex items-center gap-2 shrink-0">
          
          <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-full mr-2">
            <button
              onClick={exportData}
              title="Export Data"
              className="p-2 rounded-full text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              onClick={handleImportClick}
              title="Import Data"
              className="p-2 rounded-full text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              <Upload className="w-4 h-4" />
            </button>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={importData} 
              accept=".json" 
              className="hidden" 
            />
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className={cn(
              "p-2 rounded-full transition-all duration-300",
              "hover:bg-slate-100 dark:hover:bg-slate-800",
              "text-slate-600 dark:text-slate-400"
            )}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <Moon className="w-5 h-5" />
            ) : (
              <Sun className="w-5 h-5" />
            )}
          </button>
        </div>

      </div>
    </nav>
  );
}
