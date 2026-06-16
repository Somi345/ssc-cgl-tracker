import React from 'react';
import * as Icons from 'lucide-react';
import { TopicCard } from './TopicCard';
import { cn } from '../lib/utils';

export function SubjectSection({ subject, completedTopics, onToggleTopic }) {
  const IconComponent = Icons[subject.icon] || Icons.Book;
  
  const subjectTopics = subject.topics;
  const completedSubjectTopics = subjectTopics.filter(t => completedTopics.includes(t.id));
  const progressPercentage = subjectTopics.length === 0 ? 0 : Math.round((completedSubjectTopics.length / subjectTopics.length) * 100);

  if (subjectTopics.length === 0) return null;

  return (
    <div className="mb-10 last:mb-0">
      {/* Subject Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-4">
        <div className="flex items-center gap-3">
          <div className={cn("p-2.5 rounded-xl", subject.lightBgColor, subject.darkBgColor, subject.color)}>
            <IconComponent className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100">
              {subject.title}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {completedSubjectTopics.length} of {subjectTopics.length} topics completed
            </p>
          </div>
        </div>

        {/* Subject Progress Bar */}
        <div className="flex items-center gap-3 w-full sm:w-48">
          <div className="h-2 flex-1 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div 
              className={cn("h-full transition-all duration-1000 ease-out rounded-full", subject.bgColor)}
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <span className="text-sm font-semibold text-slate-600 dark:text-slate-300 min-w-[3ch]">
            {progressPercentage}%
          </span>
        </div>
      </div>

      {/* Topics List */}
      <div className="space-y-3 pl-2 sm:pl-14 border-l-2 border-slate-100 dark:border-slate-800/50">
        {subjectTopics.map((topic) => (
          <TopicCard 
            key={topic.id}
            topic={topic}
            isCompleted={completedTopics.includes(topic.id)}
            onToggle={onToggleTopic}
          />
        ))}
      </div>
    </div>
  );
}
