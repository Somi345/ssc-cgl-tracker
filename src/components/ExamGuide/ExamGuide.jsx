import React from 'react';
import { ArrowDown, CheckCircle, Monitor, FileText, Target, BookOpen, Clock, AlertCircle } from 'lucide-react';

export function ExamGuide() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-3xl p-8 sm:p-10 text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">SSC CGL Exam Guide</h2>
          <p className="text-indigo-100 text-lg max-w-2xl">
            A complete beginner-friendly overview of the Staff Selection Commission Combined Graduate Level examination process and pattern.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Flow & Extra Info */}
        <div className="space-y-8 lg:col-span-1">
          {/* Selection Flow */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Selection Flow</h3>
            </div>
            
            <div className="space-y-2 relative">
              <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-slate-200 dark:bg-slate-800"></div>
              
              <div className="flex gap-4 relative z-10">
                <div className="w-12 h-12 rounded-full bg-white dark:bg-slate-900 border-4 border-indigo-500 flex items-center justify-center shrink-0 font-bold text-slate-700 dark:text-slate-300">1</div>
                <div className="pt-2">
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">Tier 1 Exam</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Qualifying Computer Based Test</p>
                </div>
              </div>
              
              <div className="flex justify-center py-1"><ArrowDown className="w-5 h-5 text-slate-300 dark:text-slate-700" /></div>
              
              <div className="flex gap-4 relative z-10">
                <div className="w-12 h-12 rounded-full bg-white dark:bg-slate-900 border-4 border-violet-500 flex items-center justify-center shrink-0 font-bold text-slate-700 dark:text-slate-300">2</div>
                <div className="pt-2">
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">Tier 2 Exam</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Merit Deciding Papers</p>
                </div>
              </div>
              
              <div className="flex justify-center py-1"><ArrowDown className="w-5 h-5 text-slate-300 dark:text-slate-700" /></div>
              
              <div className="flex gap-4 relative z-10">
                <div className="w-12 h-12 rounded-full bg-white dark:bg-slate-900 border-4 border-emerald-500 flex items-center justify-center shrink-0 font-bold text-slate-700 dark:text-slate-300">3</div>
                <div className="pt-2">
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">Document Verification</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">By User Departments</p>
                </div>
              </div>
              
              <div className="flex justify-center py-1"><ArrowDown className="w-5 h-5 text-slate-300 dark:text-slate-700" /></div>
              
              <div className="flex gap-4 relative z-10">
                <div className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-md">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div className="pt-3">
                  <h4 className="font-bold text-indigo-600 dark:text-indigo-400">Final Selection</h4>
                </div>
              </div>
            </div>
          </div>

          {/* Extra Info */}
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-3xl p-6 border border-slate-200 dark:border-slate-800">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-500" />
              Important Notes
            </h3>
            
            <div className="space-y-4">
              <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm">
                <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-1">Normal Posts</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  For posts like Inspector, ASO, CBIC, Income Tax, etc., <strong>only Tier 2 Paper 1</strong> is required.
                </p>
              </div>
              
              <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm">
                <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-1">Paper 2: Statistics</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">Only required for the <strong>JSO</strong> (Junior Statistical Officer) post.</p>
              </div>
              
              <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm">
                <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-1">Paper 3: Finance & Economics</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">Only required for the <strong>AAO</strong> (Assistant Audit/Accounts Officer) post.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Pattern Cards */}
        <div className="space-y-8 lg:col-span-2">
          
          {/* Tier 1 Pattern */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                  <Monitor className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Tier 1 Pattern</h3>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Qualifying Nature • Online CBT</p>
                </div>
              </div>
              <div className="flex gap-2">
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-300">
                  <Clock className="w-4 h-4" /> 60 mins
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 dark:bg-red-500/10 rounded-lg text-sm font-semibold text-red-600 dark:text-red-400">
                  -0.5 marks
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { name: 'Reasoning', q: 25, m: 50, color: 'text-purple-600 bg-purple-50 dark:bg-purple-500/10' },
                { name: 'General Awareness', q: 25, m: 50, color: 'text-amber-600 bg-amber-50 dark:bg-amber-500/10' },
                { name: 'Quantitative Aptitude', q: 25, m: 50, color: 'text-blue-600 bg-blue-50 dark:bg-blue-500/10' },
                { name: 'English Comprehension', q: 25, m: 50, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10' },
              ].map((sub, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                  <div className="font-bold text-slate-700 dark:text-slate-200">{sub.name}</div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-slate-900 dark:text-white">{sub.q} Qs</div>
                    <div className="text-xs font-semibold text-slate-500">{sub.m} Marks</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 flex items-center justify-between">
              <span className="font-bold text-indigo-900 dark:text-indigo-200">Total</span>
              <div className="text-right flex gap-4">
                <span className="font-bold text-indigo-700 dark:text-indigo-300">100 Questions</span>
                <span className="font-bold text-indigo-700 dark:text-indigo-300">200 Marks</span>
              </div>
            </div>
          </div>

          {/* Tier 2 Pattern */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-violet-300 dark:hover:border-violet-700 transition-colors">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-violet-100 dark:bg-violet-500/20 flex items-center justify-center text-violet-600 dark:text-violet-400">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Tier 2 Pattern</h3>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Paper 1 (Compulsory for all posts)</p>
                </div>
              </div>
              <div className="px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-xl shadow-sm">
                <div className="text-xs font-medium opacity-90">Final Merit Score</div>
                <div className="text-lg font-black tracking-wide">390 Marks</div>
              </div>
            </div>

            <div className="space-y-4">
              
              {/* Section 1 */}
              <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
                <div className="bg-slate-50 dark:bg-slate-800/80 px-4 py-2 border-b border-slate-200 dark:border-slate-800 font-bold text-sm text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                  Section 1 (1 Hour)
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800/50">
                  <div className="p-4 flex justify-between items-center bg-white dark:bg-slate-900">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Mathematical Abilities</span>
                    <span className="font-bold text-slate-900 dark:text-white">30 Qs • 90 Marks</span>
                  </div>
                  <div className="p-4 flex justify-between items-center bg-white dark:bg-slate-900">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Reasoning & General Intelligence</span>
                    <span className="font-bold text-slate-900 dark:text-white">30 Qs • 90 Marks</span>
                  </div>
                </div>
              </div>

              {/* Section 2 */}
              <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
                <div className="bg-slate-50 dark:bg-slate-800/80 px-4 py-2 border-b border-slate-200 dark:border-slate-800 font-bold text-sm text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                  Section 2 (1 Hour)
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800/50">
                  <div className="p-4 flex justify-between items-center bg-white dark:bg-slate-900">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">English Language & Comprehension</span>
                    <span className="font-bold text-slate-900 dark:text-white">45 Qs • 135 Marks</span>
                  </div>
                  <div className="p-4 flex justify-between items-center bg-white dark:bg-slate-900">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">General Awareness</span>
                    <span className="font-bold text-slate-900 dark:text-white">25 Qs • 75 Marks</span>
                  </div>
                </div>
              </div>

              {/* Section 3 */}
              <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
                <div className="bg-slate-50 dark:bg-slate-800/80 px-4 py-2 border-b border-slate-200 dark:border-slate-800 font-bold text-sm text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                  Section 3 (Qualifying)
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800/50">
                  <div className="p-4 flex justify-between items-center bg-white dark:bg-slate-900">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Computer Knowledge Test</span>
                    <div className="text-right">
                      <span className="block font-bold text-slate-900 dark:text-white">20 Qs • 60 Marks</span>
                      <span className="text-xs font-semibold text-amber-600 dark:text-amber-500">15 mins</span>
                    </div>
                  </div>
                  <div className="p-4 flex justify-between items-center bg-white dark:bg-slate-900">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Data Entry Speed Test (DEST)</span>
                    <div className="text-right">
                      <span className="block font-bold text-slate-900 dark:text-white">Qualifying</span>
                      <span className="text-xs font-semibold text-amber-600 dark:text-amber-500">15 mins</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
