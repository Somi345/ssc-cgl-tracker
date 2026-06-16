import React, { useState, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { DashboardOverview } from './components/DashboardOverview';
import { FilterBar } from './components/FilterBar';
import { SubjectSection } from './components/SubjectSection';
import { PracticeZone } from './components/PracticeZone/PracticeZone';
import { RevisionTracker } from './components/Revision/RevisionTracker';
import { MistakeNotebook } from './components/Mistakes/MistakeNotebook';
import { ExamGuide } from './components/ExamGuide/ExamGuide';
import { syllabusData, getAllTopics } from './data/syllabus';
import { useProgress, useTheme, useMockTests, useRevisions, useMistakes } from './hooks/useAppHooks';

function App() {
  const { theme, toggleTheme } = useTheme();
  const { completedTopics, toggleTopic } = useProgress();
  const { mockTests, addMockTest, deleteMockTest } = useMockTests();
  const { revisions, addRevision, markRevised, deleteRevision } = useRevisions();
  const { mistakes, addMistake, deleteMistake } = useMistakes();
  
  const [currentTab, setCurrentTab] = useState('syllabus'); // 'syllabus', 'practice', 'revisions', 'mistakes'
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const allTopics = useMemo(() => getAllTopics(), []);
  const totalTopicsCount = allTopics.length;
  const completedTopicsCount = allTopics.filter(t => completedTopics.includes(t.id)).length;

  const filteredSyllabus = useMemo(() => {
    return syllabusData.map(subject => {
      const filteredTopics = subject.topics.filter(topic => {
        const matchesSearch = topic.name.toLowerCase().includes(searchQuery.toLowerCase());
        if (!matchesSearch) return false;
        const isCompleted = completedTopics.includes(topic.id);
        if (filterStatus === 'completed' && !isCompleted) return false;
        if (filterStatus === 'pending' && isCompleted) return false;
        return true;
      });
      return { ...subject, topics: filteredTopics };
    }).filter(subject => subject.topics.length > 0);
  }, [searchQuery, filterStatus, completedTopics]);

  return (
    <div className="min-h-screen">
      <Navbar 
        theme={theme} 
        toggleTheme={toggleTheme} 
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentTab === 'syllabus' && (
          <>
            <DashboardOverview totalTopics={totalTopicsCount} completedTopicsCount={completedTopicsCount} />
            <FilterBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} filterStatus={filterStatus} setFilterStatus={setFilterStatus} />
            <div className="space-y-12">
              {filteredSyllabus.length > 0 ? (
                filteredSyllabus.map(subject => (
                  <SubjectSection key={subject.id} subject={subject} completedTopics={completedTopics} onToggleTopic={toggleTopic} />
                ))
              ) : (
                <div className="text-center py-20">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 mb-4"><span className="text-2xl">🔍</span></div>
                  <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-1">No topics found</h3>
                  <p className="text-slate-500 dark:text-slate-400">Try adjusting your search or filter settings.</p>
                </div>
              )}
            </div>
          </>
        )}

        {currentTab === 'practice' && (
          <PracticeZone mockTests={mockTests} addMockTest={addMockTest} deleteMockTest={deleteMockTest} />
        )}

        {currentTab === 'revisions' && (
          <RevisionTracker revisions={revisions} addRevision={addRevision} markRevised={markRevised} deleteRevision={deleteRevision} />
        )}

        {currentTab === 'mistakes' && (
          <MistakeNotebook mistakes={mistakes} addMistake={addMistake} deleteMistake={deleteMistake} />
        )}

        {currentTab === 'guide' && (
          <ExamGuide />
        )}
      </main>
    </div>
  );
}

export default App;
