import { useState, useEffect } from 'react';

export function useProgress() {
  const [completedTopics, setCompletedTopics] = useState(() => {
    try {
      const item = window.localStorage.getItem('ssc-cgl-progress');
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.warn('Failed to parse progress from localStorage', error);
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('ssc-cgl-progress', JSON.stringify(completedTopics));
    } catch (error) {
      console.warn('Failed to save progress to localStorage', error);
    }
  }, [completedTopics]);

  const toggleTopic = (topicId) => {
    setCompletedTopics((prev) => {
      if (prev.includes(topicId)) {
        return prev.filter((id) => id !== topicId);
      }
      return [...prev, topicId];
    });
  };

  return {
    completedTopics,
    toggleTopic,
  };
}

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = window.localStorage.getItem('theme');
      if (savedTheme) {
        return savedTheme;
      }
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    }
    return 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return { theme, toggleTheme };
}

export function useMockTests() {
  const [mockTests, setMockTests] = useState(() => {
    try {
      const item = window.localStorage.getItem('ssc-cgl-mocks');
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.warn('Failed to parse mock tests from localStorage', error);
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('ssc-cgl-mocks', JSON.stringify(mockTests));
    } catch (error) {
      console.warn('Failed to save mock tests to localStorage', error);
    }
  }, [mockTests]);

  const addMockTest = (testData) => {
    const newTest = {
      ...testData,
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString()
    };
    setMockTests(prev => [newTest, ...prev]);
  };

  const deleteMockTest = (id) => {
    setMockTests(prev => prev.filter(test => test.id !== id));
  };

  return {
    mockTests,
    addMockTest,
    deleteMockTest
  };
}

export function useRevisions() {
  const [revisions, setRevisions] = useState(() => {
    try {
      const item = window.localStorage.getItem('ssc-cgl-revisions');
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.warn('Failed to parse revisions from localStorage', error);
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('ssc-cgl-revisions', JSON.stringify(revisions));
    } catch (error) {
      console.warn('Failed to save revisions to localStorage', error);
    }
  }, [revisions]);

  const addRevision = (data) => {
    const newRevision = {
      ...data,
      id: crypto.randomUUID(),
      lastRevisionDate: new Date().toISOString().split('T')[0],
      revisionCount: 0
    };
    setRevisions(prev => [newRevision, ...prev]);
  };

  const markRevised = (id, nextDate) => {
    setRevisions(prev => prev.map(rev => {
      if (rev.id === id) {
        return {
          ...rev,
          lastRevisionDate: new Date().toISOString().split('T')[0],
          nextRevisionDate: nextDate,
          revisionCount: rev.revisionCount + 1
        };
      }
      return rev;
    }));
  };

  const deleteRevision = (id) => {
    setRevisions(prev => prev.filter(r => r.id !== id));
  };

  return { revisions, addRevision, markRevised, deleteRevision };
}

export function useMistakes() {
  const [mistakes, setMistakes] = useState(() => {
    try {
      const item = window.localStorage.getItem('ssc-cgl-mistakes');
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.warn('Failed to parse mistakes from localStorage', error);
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('ssc-cgl-mistakes', JSON.stringify(mistakes));
    } catch (error) {
      console.warn('Failed to save mistakes to localStorage', error);
    }
  }, [mistakes]);

  const addMistake = (data) => {
    const newMistake = {
      ...data,
      id: crypto.randomUUID(),
      dateAdded: new Date().toISOString().split('T')[0]
    };
    setMistakes(prev => [newMistake, ...prev]);
  };

  const deleteMistake = (id) => {
    setMistakes(prev => prev.filter(m => m.id !== id));
  };

  return { mistakes, addMistake, deleteMistake };
}

export function useBackup() {
  const exportData = () => {
    const data = {
      progress: localStorage.getItem('ssc-cgl-progress'),
      mocks: localStorage.getItem('ssc-cgl-mocks'),
      revisions: localStorage.getItem('ssc-cgl-revisions'),
      mistakes: localStorage.getItem('ssc-cgl-mistakes'),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ssc-cgl-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const importData = (event) => {
    return new Promise((resolve, reject) => {
      const file = event.target.files?.[0];
      if (!file) return reject('No file selected');

      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          if (data.progress) localStorage.setItem('ssc-cgl-progress', data.progress);
          if (data.mocks) localStorage.setItem('ssc-cgl-mocks', data.mocks);
          if (data.revisions) localStorage.setItem('ssc-cgl-revisions', data.revisions);
          if (data.mistakes) localStorage.setItem('ssc-cgl-mistakes', data.mistakes);
          
          window.location.reload(); // Reload to reflect state
          resolve(true);
        } catch (error) {
          reject(error);
        }
      };
      reader.readAsText(file);
    });
  };

  return { exportData, importData };
}
