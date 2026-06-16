import React, { useState } from 'react';
import { Activity, Plus, Trash2, TrendingUp } from 'lucide-react';
import { cn } from '../../lib/utils';

export function MockAnalysisTracker({ mockTests, addMockTest, deleteMockTest }) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    tier: 'Tier 1',
    date: new Date().toISOString().split('T')[0],
    total: '',
    maths: '',
    reasoning: '',
    english: '',
    gk: '',
    mistakes: '',
    weakTopics: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.total) return;
    addMockTest(formData);
    setFormData({ ...formData, total: '', maths: '', reasoning: '', english: '', gk: '', mistakes: '', weakTopics: '' });
    setShowForm(false);
  };

  // Stats calculation
  const totalMocks = mockTests.length;
  const highestScore = totalMocks > 0 ? Math.max(...mockTests.map(t => Number(t.total))) : 0;
  const averageScore = totalMocks > 0 ? Math.round(mockTests.reduce((acc, curr) => acc + Number(curr.total), 0) / totalMocks) : 0;

  // For graph (take last 10, reversed so oldest is left)
  const graphData = [...mockTests].slice(0, 10).reverse();

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 dark:border-slate-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-rose-100 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100">Mock Analysis</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Track scores and mistakes</p>
          </div>
        </div>
        
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-medium transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Add Score
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Highest Score</p>
          <p className="text-2xl font-black text-slate-800 dark:text-slate-100 mt-1">{highestScore}</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Average Score</p>
          <p className="text-2xl font-black text-slate-800 dark:text-slate-100 mt-1">{averageScore}</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 col-span-2 md:col-span-1">
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Total Mocks</p>
          <p className="text-2xl font-black text-slate-800 dark:text-slate-100 mt-1">{totalMocks}</p>
        </div>
      </div>

      {/* Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="mb-8 p-5 bg-slate-50 dark:bg-slate-800/50 border border-indigo-100 dark:border-indigo-900/30 rounded-2xl space-y-4">
          <h3 className="font-bold text-slate-800 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 pb-2">New Mock Entry</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Tier</label>
              <select 
                className="w-full p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white"
                value={formData.tier} onChange={(e) => setFormData({...formData, tier: e.target.value})}
              >
                <option>Tier 1</option>
                <option>Tier 2</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Date</label>
              <input type="date" required className="w-full p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Total Marks</label>
              <input type="number" required placeholder="e.g. 145" className="w-full p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white" value={formData.total} onChange={(e) => setFormData({...formData, total: e.target.value})} />
            </div>
            
            {/* Sectional Scores */}
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Maths</label>
              <input type="number" placeholder="Score" className="w-full p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white" value={formData.maths} onChange={(e) => setFormData({...formData, maths: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Reasoning</label>
              <input type="number" placeholder="Score" className="w-full p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white" value={formData.reasoning} onChange={(e) => setFormData({...formData, reasoning: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">English</label>
              <input type="number" placeholder="Score" className="w-full p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white" value={formData.english} onChange={(e) => setFormData({...formData, english: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">GK</label>
              <input type="number" placeholder="Score" className="w-full p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white" value={formData.gk} onChange={(e) => setFormData({...formData, gk: e.target.value})} />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Mistakes</label>
              <textarea rows={2} placeholder="Silly mistakes, calculation errors..." className="w-full p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white" value={formData.mistakes} onChange={(e) => setFormData({...formData, mistakes: e.target.value})} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Weak Topics</label>
              <textarea rows={2} placeholder="Algebra, Active Passive..." className="w-full p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white" value={formData.weakTopics} onChange={(e) => setFormData({...formData, weakTopics: e.target.value})} />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-700">
            <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors shadow-sm">Save Entry</button>
          </div>
        </form>
      )}

      {/* Improvement Graph (Simple CSS Bar Graph) */}
      {graphData.length > 0 && (
        <div className="mb-8">
          <h3 className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            Improvement Graph (Last {graphData.length})
          </h3>
          <div className="h-40 flex items-end gap-2 pb-2 border-b border-slate-200 dark:border-slate-700">
            {graphData.map((test, index) => {
              const heightPercent = Math.min(100, Math.max(0, (Number(test.total) / (test.tier === 'Tier 1' ? 200 : 390)) * 100));
              return (
                <div key={test.id} className="flex-1 flex flex-col justify-end items-center group relative h-full">
                  <div className="w-full bg-indigo-500 hover:bg-indigo-400 transition-colors rounded-t-sm" style={{ height: `${heightPercent}%` }}></div>
                  
                  {/* Tooltip */}
                  <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs py-1 px-2 rounded pointer-events-none whitespace-nowrap z-10 transition-opacity">
                    {test.total} ({test.tier})
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* History List */}
      <div>
        <h3 className="font-bold text-slate-800 dark:text-slate-200 mb-4">Recent Mocks</h3>
        <div className="space-y-3 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
          {mockTests.length === 0 ? (
            <p className="text-sm text-slate-500 italic text-center py-4">No mock tests added yet.</p>
          ) : (
            mockTests.map((test) => (
              <div key={test.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-800 transition-colors bg-white dark:bg-slate-900">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className="text-xs font-bold px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-md mr-2">
                      {test.tier}
                    </span>
                    <span className="text-sm text-slate-500 dark:text-slate-400">{test.date}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-black text-lg text-indigo-600 dark:text-indigo-400">{test.total}</span>
                    <button onClick={() => deleteMockTest(test.id)} className="text-slate-400 hover:text-red-500 transition-colors" title="Delete record">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <div className="grid grid-cols-4 gap-2 mb-3">
                  <div className="text-xs text-center p-1.5 bg-slate-50 dark:bg-slate-800/30 rounded-lg">M: <span className="font-semibold text-slate-700 dark:text-slate-300">{test.maths || '-'}</span></div>
                  <div className="text-xs text-center p-1.5 bg-slate-50 dark:bg-slate-800/30 rounded-lg">R: <span className="font-semibold text-slate-700 dark:text-slate-300">{test.reasoning || '-'}</span></div>
                  <div className="text-xs text-center p-1.5 bg-slate-50 dark:bg-slate-800/30 rounded-lg">E: <span className="font-semibold text-slate-700 dark:text-slate-300">{test.english || '-'}</span></div>
                  <div className="text-xs text-center p-1.5 bg-slate-50 dark:bg-slate-800/30 rounded-lg">GK: <span className="font-semibold text-slate-700 dark:text-slate-300">{test.gk || '-'}</span></div>
                </div>

                {(test.mistakes || test.weakTopics) && (
                  <div className="mt-2 text-xs space-y-1 text-slate-600 dark:text-slate-400">
                    {test.mistakes && <p><strong className="text-slate-700 dark:text-slate-300">Mistakes:</strong> {test.mistakes}</p>}
                    {test.weakTopics && <p><strong className="text-slate-700 dark:text-slate-300">Weak Topics:</strong> {test.weakTopics}</p>}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
