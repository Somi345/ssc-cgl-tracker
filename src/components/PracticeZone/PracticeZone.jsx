import React from 'react';
import { TargetTracker } from './TargetTracker';
import { PYQSection } from './PYQSection';
import { MockLinks } from './MockLinks';
import { MockAnalysisTracker } from './MockAnalysisTracker';

export function PracticeZone({ mockTests, addMockTest, deleteMockTest }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Left Column (Main Content) */}
      <div className="lg:col-span-8 space-y-8">
        <MockAnalysisTracker 
          mockTests={mockTests} 
          addMockTest={addMockTest} 
          deleteMockTest={deleteMockTest} 
        />
        <PYQSection />
      </div>

      {/* Right Column (Sidebars) */}
      <div className="lg:col-span-4 space-y-8">
        <TargetTracker mockTests={mockTests} />
        
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 dark:border-slate-800">
          <MockLinks />
        </div>
      </div>
    </div>
  );
}
