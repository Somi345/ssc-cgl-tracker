const fs = require('fs');

const data = JSON.parse(fs.readFileSync('links.json', 'utf8'));
const results = data.results;

const genericNotesLink = "https://testbook.com/ssc-cgl-preparation";
const genericPyqLink = "https://testbook.com/ssc-cgl-exam/previous-year-papers";

const createTopicsCode = (subjectData, pyqLink) => {
  return '[\n' + subjectData.map((t, idx) => {
    return `    {
      id: \`${t.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${idx + 1}\`,
      name: "${t.name}",
      subject: "${t.subjectName}",
      youtube: "${t.youtube}",
      notes: "${genericNotesLink}",
      pyq: "${pyqLink}"
    }`;
  }).join(',\n') + '\n  ]';
};

// Map subjects
const mapSubject = (key, title, icon, color, bgColor, lightBgColor, darkBgColor, pyqLink) => {
  const topics = results[key].map(t => ({ ...t, subjectName: title }));
  return `  {
    id: '${key.toLowerCase()}',
    title: '${title}',
    icon: '${icon}',
    color: '${color}',
    bgColor: '${bgColor}',
    lightBgColor: '${lightBgColor}',
    darkBgColor: '${darkBgColor}',
    topics: ${createTopicsCode(topics, pyqLink)}
  }`;
};

const syllabusCode = `export const syllabusData = [
${mapSubject('Quant', 'Quantitative Aptitude', 'Calculator', 'text-blue-500', 'bg-blue-500', 'bg-blue-50', 'dark:bg-blue-500/10', 'https://cracku.in/ssc-cgl-maths-questions')},
${mapSubject('Reasoning', 'Reasoning', 'BrainCircuit', 'text-purple-500', 'bg-purple-500', 'bg-purple-50', 'dark:bg-purple-500/10', 'https://cracku.in/ssc-cgl-reasoning-questions')},
${mapSubject('English', 'English', 'BookOpen', 'text-emerald-500', 'bg-emerald-500', 'bg-emerald-50', 'dark:bg-emerald-500/10', 'https://cracku.in/ssc-cgl-english-questions')},
${mapSubject('GK', 'General Knowledge', 'Globe', 'text-amber-500', 'bg-amber-500', 'bg-amber-50', 'dark:bg-amber-500/10', 'https://cracku.in/ssc-cgl-gk-questions')},
${mapSubject('Computer', 'Computer', 'Monitor', 'text-cyan-500', 'bg-cyan-500', 'bg-cyan-50', 'dark:bg-cyan-500/10', 'https://testbook.com/objective-questions/ssc-cgl-computer-knowledge')}
];

export const getAllTopics = () => {
  return syllabusData.flatMap(subject => subject.topics);
};
`;

fs.writeFileSync('src/data/syllabus.js', syllabusCode);

// Update practiceData.js
let practiceData = fs.readFileSync('src/data/practiceData.js', 'utf8');
practiceData = practiceData.replace(/https:\/\/testbook\.com\/ssc-cgl-previous-year-question-paper/g, 'https://testbook.com/ssc-cgl-exam/previous-year-papers');
fs.writeFileSync('src/data/practiceData.js', practiceData);

console.log('Syllabus and PracticeData updated successfully.');
