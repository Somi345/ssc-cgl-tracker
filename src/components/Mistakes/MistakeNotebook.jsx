import React, { useState } from 'react';
import { AlertTriangle, Plus, Trash2, Search } from 'lucide-react';

export function MistakeNotebook({ mistakes, addMistake, deleteMistake }) {
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState({ subject: 'Maths', topic: '', question: '', solution: '', reason: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.question || !formData.topic) return;
    addMistake(formData);
    setFormData({ subject: 'Maths', topic: '', question: '', solution: '', reason: '' });
    setShowForm(false);
  };

  const filteredMistakes = mistakes.filter(m => 
    m.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
    m.topic.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 dark:border-slate-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100">Mistake Notebook</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Log errors so you never repeat them</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search mistakes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white"
            />
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-medium transition-colors shadow-sm shrink-0"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-8 p-5 bg-slate-50 dark:bg-slate-800/50 border border-indigo-100 dark:border-indigo-900/30 rounded-2xl space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Subject</label>
              <select className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white" value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})}>
                <option>Maths</option><option>Reasoning</option><option>English</option><option>GK</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Topic</label>
              <input type="text" required placeholder="e.g. Geometry" className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white" value={formData.topic} onChange={(e) => setFormData({...formData, topic: e.target.value})} />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Question / Error Context</label>
            <textarea rows={2} required placeholder="What was the question?" className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white" value={formData.question} onChange={(e) => setFormData({...formData, question: e.target.value})} />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Correct Solution / Concept</label>
            <textarea rows={2} required placeholder="How to actually solve it..." className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white" value={formData.solution} onChange={(e) => setFormData({...formData, solution: e.target.value})} />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Reason for Mistake</label>
            <input type="text" required placeholder="Silly mistake, forgot formula, lack of time..." className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white" value={formData.reason} onChange={(e) => setFormData({...formData, reason: e.target.value})} />
          </div>
          
          <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-700">
            <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors shadow-sm">Save Mistake</button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {filteredMistakes.length === 0 ? (
          <p className="text-slate-500 italic text-center py-8">No mistakes recorded yet. Keep practicing!</p>
        ) : (
          filteredMistakes.map((m) => (
            <div key={m.id} className="relative p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/30 hover:border-indigo-300 dark:hover:border-indigo-700/50 transition-colors group">
              <button onClick={() => deleteMistake(m.id)} className="absolute top-4 right-4 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                <Trash2 className="w-4 h-4" />
              </button>
              
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="text-[10px] font-bold px-2 py-1 uppercase tracking-wider bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-md">
                  {m.subject}
                </span>
                <span className="text-[10px] font-bold px-2 py-1 uppercase tracking-wider bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-md">
                  {m.topic}
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 ml-auto mr-6">
                  {m.dateAdded}
                </span>
              </div>
              
              <div className="space-y-3">
                <div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-1">Question</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{m.question}</p>
                </div>
                <div className="p-3 bg-emerald-50 dark:bg-emerald-900/10 rounded-xl border border-emerald-100 dark:border-emerald-900/30">
                  <h4 className="text-sm font-bold text-emerald-800 dark:text-emerald-400 mb-1">Correct Solution</h4>
                  <p className="text-sm text-emerald-700 dark:text-emerald-300">{m.solution}</p>
                </div>
                <div className="flex items-start gap-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0 mt-0.5">Reason:</span>
                  <p className="text-sm text-slate-700 dark:text-slate-300">{m.reason}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
