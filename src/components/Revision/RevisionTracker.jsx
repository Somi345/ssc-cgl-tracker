import React, { useState } from 'react';
import { Clock, Plus, CheckCircle, Trash2 } from 'lucide-react';

export function RevisionTracker({ revisions, addRevision, markRevised, deleteRevision }) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ topicName: '', subject: 'Maths' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.topicName) return;
    addRevision(formData);
    setFormData({ topicName: '', subject: 'Maths' });
    setShowForm(false);
  };

  const handleMarkRevised = (id) => {
    const today = new Date();
    today.setDate(today.getDate() + 3); // Default next revision in 3 days
    markRevised(id, today.toISOString().split('T')[0]);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 dark:border-slate-800">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100">Revision Tracker</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Spaced repetition log</p>
          </div>
        </div>
        
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-medium transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Add Topic
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-8 p-5 bg-slate-50 dark:bg-slate-800/50 border border-indigo-100 dark:border-indigo-900/30 rounded-2xl flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            required
            placeholder="Topic Name (e.g. Percentage Basics)"
            className="flex-1 p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white"
            value={formData.topicName}
            onChange={(e) => setFormData({...formData, topicName: e.target.value})}
          />
          <select
            className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white"
            value={formData.subject}
            onChange={(e) => setFormData({...formData, subject: e.target.value})}
          >
            <option>Maths</option>
            <option>Reasoning</option>
            <option>English</option>
            <option>GK</option>
          </select>
          <button type="submit" className="px-6 py-3 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors">
            Save
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {revisions.length === 0 ? (
          <p className="col-span-full text-slate-500 italic text-center py-8">No topics scheduled for revision.</p>
        ) : (
          revisions.map((rev) => (
            <div key={rev.id} className="relative p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors">
              <button onClick={() => deleteRevision(rev.id)} className="absolute top-4 right-4 text-slate-400 hover:text-red-500">
                <Trash2 className="w-4 h-4" />
              </button>
              
              <span className="text-xs font-bold px-2 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-md mb-3 inline-block">
                {rev.subject}
              </span>
              <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-4">{rev.topicName}</h3>
              
              <div className="grid grid-cols-2 gap-2 text-xs mb-4">
                <div className="p-2 bg-white dark:bg-slate-900 rounded-lg border border-slate-100 dark:border-slate-800">
                  <p className="text-slate-500 dark:text-slate-400 mb-1">Last Revised</p>
                  <p className="font-semibold text-slate-700 dark:text-slate-300">{rev.lastRevisionDate}</p>
                </div>
                <div className="p-2 bg-white dark:bg-slate-900 rounded-lg border border-slate-100 dark:border-slate-800">
                  <p className="text-slate-500 dark:text-slate-400 mb-1">Next Revision</p>
                  <p className="font-semibold text-orange-600 dark:text-orange-400">{rev.nextRevisionDate || 'Today'}</p>
                </div>
              </div>

              <div className="flex items-center justify-between mt-auto">
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Revisions: <strong className="text-indigo-600 dark:text-indigo-400">{rev.revisionCount}</strong>
                </span>
                <button
                  onClick={() => handleMarkRevised(rev.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-900/30 dark:hover:bg-emerald-800/50 text-emerald-700 dark:text-emerald-400 rounded-lg text-xs font-bold transition-colors"
                >
                  <CheckCircle className="w-4 h-4" />
                  Mark Done
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
