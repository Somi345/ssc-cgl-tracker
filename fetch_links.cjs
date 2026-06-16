const ytSearch = require('yt-search');
const fs = require('fs');

const syllabus = {
  Quant: {
    teacher: 'Gagan Pratap Maths',
    topics: [
      'Number System', 'Simplification', 'LCM & HCF', 'Divisibility Rules', 'Square Roots', 'Elementary Surds',
      'Percentage', 'Ratio & Proportion', 'Average', 'Age Problems', 'Partnership', 'Profit & Loss',
      'Discount', 'Simple Interest', 'Compound Interest', 'Mixture & Alligation', 'Time & Work',
      'Pipes & Cistern', 'Time Speed Distance', 'Boat & Stream', 'Train Problems', 'Algebra',
      'Graphs of Linear Equations', 'Geometry', 'Circle and Chords', 'Tangents', 'Triangle Centres',
      'Regular Polygons', 'Mensuration 2D', 'Mensuration 3D', 'Trigonometry', 'Height & Distance',
      'Coordinate Geometry', 'Data Interpretation', 'Histogram', 'Bar Chart', 'Pie Chart', 'Frequency Polygon'
    ]
  },
  Reasoning: {
    teacher: 'Piyush Varshney',
    topics: [
      'Analogy', 'Classification', 'Series', 'Coding-Decoding', 'Blood Relation',
      'Direction Sense', 'Order & Ranking', 'Syllogism', 'Statement & Conclusion', 'Venn Diagram',
      'Calendar', 'Clock', 'Missing Number', 'Mathematical Operations', 'Dice',
      'Cube & Cuboid', 'Mirror Image', 'Water Image', 'Paper Folding/Cutting', 'Figure Series',
      'Counting Figures', 'Spatial Orientation', 'Space Visualization', 'Embedded Figures',
      'Punched Hole Pattern Folding', 'Word Building', 'Indexing', 'Address Matching',
      'Emotional Intelligence', 'Social Intelligence'
    ]
  },
  English: {
    teacher: 'Rani Mam',
    topics: [
      'Parts of Speech', 'Tenses', 'Subject Verb Agreement', 'Articles', 'Preposition',
      'Active Passive Voice', 'Direct Indirect Speech', 'Sentence Structure', 'Error Detection', 'Sentence Improvement',
      'Fill in Blanks', 'Para Jumbles', 'Shuffling of Sentences', 'Cloze Test', 'Reading Comprehension',
      'Synonyms', 'Antonyms', 'Homonyms', 'One Word Substitution', 'Idioms & Phrases', 'Spelling Correction'
    ]
  },
  GK: {
    teacher: 'Parmar SSC',
    topics: [
      'Ancient History', 'Medieval History', 'Modern History', 'Culture', 'Indian Polity', 'Indian Geography',
      'World Geography', 'Economy', 'Physics', 'Chemistry', 'Biology', 'Science and Technology',
      'Environment', 'Static GK', 'Books & Authors', 'Awards', 'Sports', 'Government Schemes', 
      'People in News', 'Important Days', 'Current Affairs'
    ]
  },
  Computer: {
    teacher: 'Parcham Classes',
    topics: [
      'Computer Basics', 'Hardware Software', 'Operating System', 'MS Word', 'MS Excel',
      'PowerPoint', 'Internet', 'Email', 'Networking', 'Cyber Security'
    ]
  }
};

const delay = ms => new Promise(res => setTimeout(res, ms));

async function fetchLinks() {
  const results = {};
  let totalTopics = 0;
  let successfulLinks = 0;
  let failedLinks = [];

  for (const [subject, data] of Object.entries(syllabus)) {
    results[subject] = [];
    for (const topic of data.topics) {
      totalTopics++;
      let query = `${data.teacher} ${topic} SSC CGL`;
      
      // Special logic for English vocabulary
      if (['Synonyms', 'Antonyms', 'Homonyms', 'One Word Substitution', 'Idioms & Phrases', 'Spelling Correction'].includes(topic)) {
        query = `Blackbook SSC Vocabulary ${topic}`;
      }

      try {
        console.log(`Searching: ${query}`);
        const r = await ytSearch(query);
        const videos = r.videos || [];
        
        let foundUrl = '#';
        for (const v of videos) {
          if (v.url.includes('youtube.com/watch?v=') && !v.url.includes('shorts')) {
            foundUrl = v.url;
            break;
          }
        }

        if (foundUrl !== '#') {
          successfulLinks++;
        } else {
          failedLinks.push(`${subject} - ${topic}`);
        }

        results[subject].push({
          name: topic,
          youtube: foundUrl
        });

        await delay(500); // Prevent rate limiting
      } catch (e) {
        console.error(`Error on ${topic}:`, e);
        failedLinks.push(`${subject} - ${topic}`);
        results[subject].push({ name: topic, youtube: '#' });
      }
    }
  }

  const report = {
    totalTopics,
    successfulLinks,
    failedLinks
  };

  fs.writeFileSync('links.json', JSON.stringify({ results, report }, null, 2));
  console.log('Finished. Summary:', report);
}

fetchLinks();
