import express from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Initialize Google GenAI
const getGenAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('GEMINI_API_KEY is not set. Using intelligent fallback generator.');
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// Company benchmark knowledge base for rich fallbacks and prompt grounding
const companyProfiles: Record<string, any> = {
  'Google': {
    techStack: ['C++', 'Java', 'Python', 'Go', 'Distributed Systems', 'Advanced Algorithms'],
    rounds: ['Online Assessment (2 Hard DSA)', 'Technical Round 1 (Data Structures & Trees/Graphs)', 'Technical Round 2 (Algorithms & DP)', 'Technical Round 3 (System Design / LLD)', 'Googliness & Behavioral'],
    focus: 'Strong emphasis on optimal time/space complexity, clean code, scalable architecture, and leadership values.',
    cgpaCutoff: '7.0+ CGPA (6.5+ in select colleges)',
    difficulty: 'Very High'
  },
  'Microsoft': {
    techStack: ['C# / .NET', 'C++', 'Java', 'Azure Cloud', 'React / TypeScript', 'DBMS / SQL'],
    rounds: ['Codility Online Test', 'Technical Round 1 (DSA & Problem Solving)', 'Technical Round 2 (OOPs, System Design & Projects)', 'Technical Round 3 (CS Fundamentals: OS, DBMS, Networks)', 'AA (As Appropriate) / Director Behavioral Round'],
    focus: 'Emphasis on clean modular coding, OOPs principles, design patterns, and growth mindset.',
    cgpaCutoff: '7.0+ CGPA',
    difficulty: 'High'
  },
  'Amazon': {
    techStack: ['Java', 'C++', 'Python', 'AWS', 'Microservices', 'NoSQL / DynamoDB'],
    rounds: ['Online Assessment (2 DSA + Work Style Assessment)', 'Technical Round 1 (DSA - Trees, Graphs, Heaps)', 'Technical Round 2 (LLD / Object Oriented Design)', 'Technical Round 3 (DSA & Problem Solving)', 'Bar Raiser (Deep dive into 16 Leadership Principles)'],
    focus: 'Deep grounding in Amazon 16 Leadership Principles (Customer Obsession, Ownership, Bias for Action) and robust DSA.',
    cgpaCutoff: '6.5+ CGPA',
    difficulty: 'Very High'
  },
  'Atlassian': {
    techStack: ['Java', 'Kotlin', 'React', 'TypeScript', 'PostgreSQL', 'Microservices'],
    rounds: ['Online Coding Challenge', 'Data Structures & Algorithms Round', 'Code Design & Craftsmanship Round', 'System Architecture Round', 'Values Interview (Open company, no bullshit)'],
    focus: 'Extremely high standards for code readability, testing, maintainability, and culture alignment.',
    cgpaCutoff: '7.5+ CGPA',
    difficulty: 'Very High'
  },
  'Adobe': {
    techStack: ['C++', 'Python', 'Algorithms', 'Computer Graphics / Image Processing', 'React', 'Cloud Services'],
    rounds: ['Online Assessment (DSA + Aptitude + Core CS)', 'Technical Round 1 (Hard DSA, Pointers, Memory)', 'Technical Round 2 (Core CS: OS, DBMS, System Architecture)', 'Director / HR Round'],
    focus: 'Deep systems knowledge, low-level optimization, algorithms, and domain interest.',
    cgpaCutoff: '7.0+ CGPA',
    difficulty: 'High'
  },
  'TCS (Digital / Prime / Ninja)': {
    techStack: ['Java', 'Python', 'SQL', 'Web Development', 'Cloud Fundamentals', 'Data Structures'],
    rounds: ['NQT Online Test (Advanced Coding + Cognitive)', 'Technical Interview (Core Java, DBMS, Projects)', 'Managerial Interview', 'HR Interview'],
    focus: 'Solid programming fundamentals, project explanation, database queries, and willingness to adapt.',
    cgpaCutoff: '6.0+ CGPA',
    difficulty: 'Moderate'
  }
};

// Placement Analysis Endpoint
app.post('/api/analyze-placement', async (req, res) => {
  try {
    const { studentProfile, favouriteCompany } = req.body;

    if (!studentProfile || !favouriteCompany) {
      return res.status(400).json({ error: 'studentProfile and favouriteCompany are required' });
    }

    const ai = getGenAI();

    const companyName = typeof favouriteCompany === 'string' ? favouriteCompany : favouriteCompany.name;
    const targetRole = studentProfile.careerGoals?.targetRole || 'Software Development Engineer (SDE)';
    const branch = studentProfile.btechBranch || 'Computer Science & Engineering';
    const year = studentProfile.yearOfStudy || '3rd Year';
    const skillsList = (studentProfile.skills || []).map((s: any) => `${s.name} (${s.level || 'Intermediate'})`).join(', ');
    const strengths = (studentProfile.strengths || []).join(', ');
    const weaknesses = (studentProfile.weaknesses || []).join(', ');
    const interests = (studentProfile.interests || []).join(', ');
    const cgpa = studentProfile.cgpa || '7.5';

    let analysisResult = null;

    if (ai) {
      try {
        const prompt = `
You are the expert career intelligence engine for "AI PLACEMENT BUDDY", an app specifically built for B.Tech engineering students aspiring to get placed in their dream company.

Analyze the following student profile against their target favourite company requirements:

STUDENT PROFILE:
- Name: ${studentProfile.fullName || 'B.Tech Student'}
- B.Tech Branch: ${branch}
- Year of Study: ${year} (Current Semester: ${studentProfile.currentSemester || 'Semester 5/6'})
- College & CGPA: ${studentProfile.collegeName || 'Engineering College'}, CGPA: ${cgpa}
- Current Skills: ${skillsList || 'Basic C++, Java, HTML/CSS'}
- Interests: ${interests || 'Full Stack Development, Algorithms'}
- Career Goals: Target Role: ${targetRole}, Target Timeline: ${studentProfile.careerGoals?.placementTimeline || 'Upcoming Placement Season'}
- Strengths: ${strengths || 'Consistent practice, OOPs concepts'}
- Weaknesses: ${weaknesses || 'Dynamic Programming, System Design, Core OS/DBMS rounds'}
- Education Details: 10th: ${studentProfile.education?.tenthPercentage || '85%'}, 12th: ${studentProfile.education?.twelfthPercentage || '85%'}, Projects: ${JSON.stringify(studentProfile.education?.projects || [])}

TARGET FAVOURITE COMPANY:
- Company Name: ${companyName}
- Target Role: ${targetRole}

Generate a comprehensive, tailored placement assessment in strict JSON format matching this schema:
{
  "favouriteCompany": "${companyName}",
  "targetRole": "${targetRole}",
  "companyOverview": {
    "hiringProfile": "Detailed 2-sentence description of what ${companyName} looks for in B.Tech campus/entry hires for ${targetRole}",
    "typicalRounds": ["Round 1: Online Assessment ...", "Round 2: ...", "Round 3: ...", "Round 4: ..."],
    "keyTechStack": ["e.g. C++", "Java", "DSA", "Distributed Systems", "SQL"],
    "cgpaCutoff": "Minimum recommended CGPA criteria (e.g. 7.0+ CGPA)",
    "expectedDifficulty": "Moderate" | "High" | "Very High"
  },
  "jobReadiness": {
    "overallScore": <number between 20 and 98 based on student's current skills vs company criteria>,
    "status": "Placement Ready" (if >=85) | "Near Target" (if 65-84) | "Building Readiness" (if 40-64) | "Early Stage" (if <40),
    "meetsRequirements": <boolean, true if overallScore >= 75, false otherwise>,
    "breakdown": {
      "dsaProblemSolving": <number 0-100>,
      "coreCsFundamentals": <number 0-100>,
      "techStackAndProjects": <number 0-100>,
      "systemDesignArchitecture": <number 0-100>,
      "behavioralAndCommunication": <number 0-100>
    },
    "verdict": "Clear, direct 2-3 sentence hiring verdict on the student's current readiness for ${companyName}.",
    "keyStrengthsLeveraged": ["Strength 1 for ${companyName}", "Strength 2"],
    "criticalGapsToClose": ["Gap 1 that could cause rejection in ${companyName}", "Gap 2"]
  },
  "skillGap": {
    "matchedSkills": [
      { "name": "Skill Name", "category": "Programming/Core CS/Framework/Database/Tools", "note": "Why this aligns well with ${companyName}" }
    ],
    "partialSkills": [
      { "name": "Skill Name", "category": "Category", "currentLevel": "Beginner/Intermediate", "requiredLevel": "Advanced", "actionNeeded": "Specific action to reach company benchmark" }
    ],
    "missingSkills": [
      { "name": "Skill Name", "category": "Category", "priority": "High" | "Medium" | "Low", "reason": "Why ${companyName} explicitly tests this in interviews" }
    ]
  },
  "careerPathRoadmap": [
    {
      "phaseNumber": 1,
      "title": "Phase 1: Foundations & High-Frequency DSA",
      "timelineWeeks": "Weeks 1-4",
      "focusArea": "Core algorithms & coding patterns asked at ${companyName}",
      "milestones": [
        { "task": "Milestone 1 description", "completed": false, "details": "Specific practice target", "category": "DSA" },
        { "task": "Milestone 2 description", "completed": false, "details": "Specific practice target", "category": "Core CS" }
      ],
      "deliverable": "Tangible benchmark outcome"
    },
    {
      "phaseNumber": 2,
      "title": "Phase 2: Company Tech Stack & Production-Grade Project",
      "timelineWeeks": "Weeks 5-8",
      "focusArea": "Build a standout project reflecting ${companyName}'s domain",
      "milestones": [
        { "task": "Milestone description", "completed": false, "details": "Details", "category": "Projects" },
        { "task": "Milestone description", "completed": false, "details": "Details", "category": "DSA" }
      ],
      "deliverable": "Deployment or project milestone"
    },
    {
      "phaseNumber": 3,
      "title": "Phase 3: Core CS Subject Deep-Dive & System Design (LLD/HLD)",
      "timelineWeeks": "Weeks 9-12",
      "focusArea": "OS, DBMS, Networks, OOPs and LLD interview patterns",
      "milestones": [
        { "task": "Milestone description", "completed": false, "details": "Details", "category": "Core CS" },
        { "task": "Milestone description", "completed": false, "details": "Details", "category": "Mock Prep" }
      ],
      "deliverable": "Mastery of top 100 core CS questions"
    },
    {
      "phaseNumber": 4,
      "title": "Phase 4: ${companyName} Mock Interviews & Behavioral Mastery",
      "timelineWeeks": "Weeks 13-16",
      "focusArea": "Past interview questions of ${companyName} and HR alignment",
      "milestones": [
        { "task": "Milestone description", "completed": false, "details": "Details", "category": "Mock Prep" },
        { "task": "Milestone description", "completed": false, "details": "Details", "category": "HR" }
      ],
      "deliverable": "Mock interview clearance with timed tests"
    }
  ],
  "learningRecommendations": [
    {
      "id": "rec-1",
      "topic": "Topic Name (e.g., Graph Algorithms & Tree Traversal for ${companyName})",
      "category": "DSA / Core CS / System Design / Framework",
      "difficulty": "Intermediate" | "Advanced",
      "whyNeededForCompany": "Why this specific topic is crucial for passing ${companyName}'s coding rounds",
      "estimatedHours": "15 Hours",
      "curatedResources": [
        { "title": "Resource Name", "type": "Practice Problems" | "Course/Tutorial" | "Docs/Guide" | "Project Blueprint", "platform": "LeetCode / NeetCode / Striver A2Z / GeeksforGeeks / YouTube", "linkOrQuery": "Search keyword or curated topic" }
      ],
      "targetInterviewQuestions": ["Sample question 1 frequently asked at ${companyName}", "Sample question 2"]
    }
  ],
  "duckMotivation": {
    "mood": "determined" (if score < 75) | "cheering" | "coaching" | "proud",
    "greeting": "Quack quack, ${studentProfile.fullName || 'Engineer'}!",
    "primaryMessage": "Inspiring, humorous, and deeply motivating message from the Placement Duck acknowledging the gaps and giving high energy encouragement specifically for cracking ${companyName}!",
    "pepTalks": [
      "Quack! Don't let graphs or dynamic programming intimidate you—every SDE at ${companyName} once struggled with them too!",
      "Consistency beats cramming! 2 quality problems a day keeps the placement anxiety away! 🦆⚡",
      "You have a solid base in your B.Tech studies. Now we just bridge these specific gaps step-by-step!"
    ],
    "actionableTodayTip": "Today's Golden Duck Mission: Solve 2 Medium problems on the missing skill area!",
    "duckSoundQuote": "QUACK! We are going to get you that offer letter from ${companyName}! 🦆💼🚀"
  }
}

Return ONLY valid raw JSON with no markdown formatting.
`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.7-flash',
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
            temperature: 0.7,
          },
        });

        const rawText = response.text || '';
        try {
          analysisResult = JSON.parse(rawText);
        } catch (parseError) {
          console.error('Failed to parse Gemini JSON output, attempting cleanup', parseError);
          const cleaned = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
          analysisResult = JSON.parse(cleaned);
        }
      } catch (geminiError) {
        console.error('Error invoking Gemini API:', geminiError);
      }
    }

    // If Gemini wasn't available or had an issue, provide intelligent, rich synthesized analysis
    if (!analysisResult) {
      analysisResult = generateSmartFallbackAnalysis(studentProfile, companyName, targetRole, branch, year, cgpa);
    }

    return res.json({ success: true, data: analysisResult });
  } catch (error: any) {
    console.error('Placement analysis server error:', error);
    return res.status(500).json({ error: error.message || 'Internal Server Error' });
  }
});

// Duck Pep Talk API endpoint for real-time companionship
app.post('/api/duck-pep-talk', async (req, res) => {
  try {
    const { studentName, companyName, readinessScore, topicOrWeakness, mood } = req.body;
    const ai = getGenAI();

    if (ai) {
      try {
        const prompt = `
You are the adorable, fiercely motivating "Placement Duck" (QuackCoach) mascot for a B.Tech engineering student named ${studentName || 'Student'} aiming for ${companyName || 'their dream company'}.
Current Job Readiness: ${readinessScore || 55}%.
Weakness or current challenge: ${topicOrWeakness || 'Interview preparation & coding confidence'}.
Desired mood: ${mood || 'determined'}.

Provide a short, hilarious, deeply energizing, and technically grounded pep-talk in 2-3 sentences. Include duck noises like "QUACK!", emojis (🦆, 💻, 🚀, ⚡, 🎯), and one practical, immediate tip to study or practice right now.
Return JSON with { "message": "...", "duckEmoji": "🦆", "actionTip": "...", "audioQuote": "..." }.
`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.7-flash',
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
          },
        });

        const parsed = JSON.parse(response.text || '{}');
        return res.json({ success: true, data: parsed });
      } catch (err) {
        console.error('Duck pep talk error:', err);
      }
    }

    // Fallback pep talk
    return res.json({
      success: true,
      data: {
        message: `QUACK! Listen to me, ${studentName || 'champ'}! ${companyName || 'Your dream company'} is looking for resilient problem solvers, not perfectionists! You've conquered ${readinessScore || 50}% of the journey—now let's demolish that ${topicOrWeakness || 'coding gap'} one line at a time! 🦆⚡`,
        duckEmoji: '🦆💪',
        actionTip: `Pick ONE ${topicOrWeakness || 'core'} problem right now, dry-run it on paper for 10 minutes, and write clean code!`,
        audioQuote: `Quack quack! Stay disciplined and that offer letter will be yours! 🦆💼`
      }
    });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
});

// Fallback intelligent analyzer when offline or without API key
function generateSmartFallbackAnalysis(
  studentProfile: any,
  companyName: string,
  targetRole: string,
  branch: string,
  year: string,
  cgpa: string
) {
  const profile = companyProfiles[companyName] || {
    techStack: ['Data Structures', 'Algorithms', 'Java / Python / C++', 'Database Management', 'System Design'],
    rounds: ['Online Coding Assessment', 'Technical Round 1 (DSA)', 'Technical Round 2 (Projects & Core CS)', 'HR / Managerial Round'],
    focus: 'Strong problem-solving capability, scalable design understanding, and communication skills.',
    cgpaCutoff: '6.5+ CGPA',
    expectedDifficulty: 'High'
  };

  const studentSkills = (studentProfile.skills || []).map((s: any) => (typeof s === 'string' ? s.toLowerCase() : s.name.toLowerCase()));
  const strengths = studentProfile.strengths || ['Problem solving', 'Quick learner'];
  const weaknesses = studentProfile.weaknesses || ['Dynamic Programming', 'System Design'];

  // Calculate simulated readiness based on skills match
  let score = 52;
  if (studentSkills.some((s: string) => s.includes('dsa') || s.includes('algo') || s.includes('c++') || s.includes('java'))) score += 15;
  if (studentSkills.some((s: string) => s.includes('react') || s.includes('node') || s.includes('spring') || s.includes('django'))) score += 10;
  if (studentSkills.some((s: string) => s.includes('sql') || s.includes('dbms') || s.includes('mongo'))) score += 8;
  if (parseFloat(cgpa) >= 8.0) score += 7;
  score = Math.min(Math.max(score, 35), 92);

  const meetsReq = score >= 75;
  const status = score >= 85 ? 'Placement Ready' : score >= 65 ? 'Near Target' : score >= 40 ? 'Building Readiness' : 'Early Stage';

  return {
    favouriteCompany: companyName,
    targetRole: targetRole,
    companyOverview: {
      hiringProfile: `${companyName} primarily seeks B.Tech graduates who demonstrate high analytical clarity, solid data structures & algorithms proficiency, and clean system engineering fundamentals for the ${targetRole} role.`,
      typicalRounds: profile.rounds,
      keyTechStack: profile.techStack,
      cgpaCutoff: profile.cgpaCutoff,
      expectedDifficulty: profile.difficulty
    },
    jobReadiness: {
      overallScore: score,
      status: status,
      meetsRequirements: meetsReq,
      breakdown: {
        dsaProblemSolving: Math.min(score + 5, 95),
        coreCsFundamentals: Math.max(score - 8, 40),
        techStackAndProjects: Math.min(score + 2, 90),
        systemDesignArchitecture: Math.max(score - 15, 30),
        behavioralAndCommunication: Math.min(score + 10, 95)
      },
      verdict: meetsReq
        ? `You have a competitive profile for ${companyName}! Focus on timed mock interviews and company-specific past problem patterns to solidify your selection.`
        : `You have a promising foundation for ${companyName}, but you currently have critical gaps in specific high-weightage interview areas (such as advanced algorithms or core CS topics). Follow the personalized roadmap below to become 100% placement ready!`,
      keyStrengthsLeveraged: [
        `Good academic foundation in B.Tech ${branch} with CGPA of ${cgpa}`,
        `Hands-on familiarity with foundational skills: ${studentProfile.skills?.slice(0, 3).map((s: any) => s.name).join(', ') || 'Coding basics'}`
      ],
      criticalGapsToClose: [
        `Master high-frequency ${companyName} question patterns (Graphs, DP, Trees)`,
        `Deepen Core CS revision (Operating Systems, DBMS Indexing, Computer Networks & OOPs)`
      ]
    },
    skillGap: {
      matchedSkills: [
        { name: studentProfile.skills?.[0]?.name || 'Object Oriented Programming', category: 'Programming', note: `Directly tested in ${companyName} technical rounds` },
        { name: 'Basic Data Structures', category: 'DSA', note: `Essential foundation for ${companyName} Online Assessments` }
      ],
      partialSkills: [
        { name: 'Advanced DSA (Graphs & DP)', category: 'DSA', currentLevel: 'Beginner / Intermediate', requiredLevel: 'Advanced', actionNeeded: `Solve 40+ LeetCode Medium/Hard problems asked in ${companyName}` },
        { name: 'System Design & Object Oriented Design', category: 'Architecture', currentLevel: 'Beginner', requiredLevel: 'Intermediate', actionNeeded: `Learn low-level design patterns and basic scalable architecture components` }
      ],
      missingSkills: [
        { name: `${companyName} Specific Interview Patterns`, category: 'Problem Solving', priority: 'High', reason: `High recurrence in previous year campus hiring drives` },
        { name: 'Production Project Deployment & Testing', category: 'Projects', priority: 'Medium', reason: `Differentiates top candidates during resume screening and technical rounds` },
        { name: 'Core CS Subject Quick-Fire Revision', category: 'Core CS', priority: 'High', reason: `Critical elimination round in technical interviews 2 & 3` }
      ]
    },
    careerPathRoadmap: [
      {
        phaseNumber: 1,
        title: 'Phase 1: DSA Foundations & Speed Coding',
        timelineWeeks: 'Weeks 1-4',
        focusArea: `Target high-frequency coding patterns for ${companyName} (Arrays, Two Pointers, Sliding Window, Trees, Heaps)`,
        milestones: [
          { task: `Solve 30 LeetCode Medium problems targeting ${companyName} tags`, completed: false, details: 'Focus on recursion, binary search, and tree traversals', category: 'DSA' },
          { task: 'Master time & space complexity analysis on whiteboards', completed: false, details: 'Practice explaining code aloud while typing', category: 'Mock Prep' }
        ],
        deliverable: 'Timed 60-minute Online Assessment score of 80%+'
      },
      {
        phaseNumber: 2,
        title: 'Phase 2: Company Tech Stack & Capstone Project',
        timelineWeeks: 'Weeks 5-8',
        focusArea: 'Build a production-grade full stack or systems project with database optimization',
        milestones: [
          { task: 'Implement authentication, caching (Redis), and clean REST/GraphQL APIs', completed: false, details: 'Document architectural decisions and trade-offs', category: 'Projects' },
          { task: 'Deploy live project on cloud with CI/CD and README showcase', completed: false, details: 'Prepare 2-minute elevator pitch for resume screening', category: 'Projects' }
        ],
        deliverable: 'Live deployed project with GitHub repo & test coverage'
      },
      {
        phaseNumber: 3,
        title: 'Phase 3: Core CS Mastery (OS, DBMS, Networks, LLD)',
        timelineWeeks: 'Weeks 9-12',
        focusArea: `Crack the technical round CS theory and design questions expected at ${companyName}`,
        milestones: [
          { task: 'Revise OS Concurrency, Deadlocks, Paging, Virtual Memory', completed: false, details: 'Study top 50 B.Tech placement interview questions', category: 'Core CS' },
          { task: 'Design 3 Classic LLD Systems (Parking Lot, Elevator, BookMyShow)', completed: false, details: 'Apply SOLID principles and UML class diagrams', category: 'Core CS' }
        ],
        deliverable: 'Confidence in 100% of standard core CS interview questions'
      },
      {
        phaseNumber: 4,
        title: `Phase 4: ${companyName} Mock Rounds & Behavioral Polish`,
        timelineWeeks: 'Weeks 13-16',
        focusArea: 'Simulate full interview day with peer mocks and HR behavioral scenarios (STAR method)',
        milestones: [
          { task: `Conduct 5 full-length mock interviews with timer and live coding`, completed: false, details: `Simulate ${companyName}'s actual round format`, category: 'Mock Prep' },
          { task: 'Draft STAR-format stories for leadership and behavioral questions', completed: false, details: 'Prepare stories on teamwork, conflict, failures, and innovation', category: 'HR' }
        ],
        deliverable: 'Final Placement Readiness Score of 90%+'
      }
    ],
    learningRecommendations: [
      {
        id: 'rec-1',
        topic: `High-Frequency ${companyName} DSA Patterns`,
        category: 'Data Structures & Algorithms',
        difficulty: 'Intermediate',
        whyNeededForCompany: `Essential to clear Round 1 Online Assessment and Technical Round 1 at ${companyName}.`,
        estimatedHours: '25 Hours',
        curatedResources: [
          { title: `Striver A2Z DSA Sheet / NeetCode 150`, type: 'Practice Problems', platform: 'LeetCode / NeetCode', linkOrQuery: 'NeetCode 150 top interview questions' },
          { title: 'Tree & Graph Traversal Deep Dive', type: 'Course/Tutorial', platform: 'YouTube / FreeCodeCamp', linkOrQuery: 'Graph algorithms BFS DFS Dijkstra' }
        ],
        targetInterviewQuestions: [
          'Find Lowest Common Ancestor in Binary Tree',
          'Course Schedule (Topological Sort)',
          'Longest Substring Without Repeating Characters'
        ]
      },
      {
        id: 'rec-2',
        topic: 'Core CS Subjects (OS, DBMS, SQL, Computer Networks)',
        category: 'Core Computer Science',
        difficulty: 'Intermediate',
        whyNeededForCompany: `${companyName} interviewers rigorously test multithreading, indexing, and network protocols in Round 2.`,
        estimatedHours: '15 Hours',
        curatedResources: [
          { title: 'Gate Smashers / Knowledge Gate Placement Series', type: 'Course/Tutorial', platform: 'YouTube', linkOrQuery: 'Operating Systems Gate Smashers placement revision' },
          { title: 'Top 50 SQL Query Interview Questions', type: 'Practice Problems', platform: 'LeetCode SQL 50', linkOrQuery: 'LeetCode SQL 50 study plan' }
        ],
        targetInterviewQuestions: [
          'Explain Process vs Thread and Context Switching overhead',
          'What is B-Tree indexing and why does it speed up queries?',
          'What happens under the hood when you type a URL in your browser?'
        ]
      },
      {
        id: 'rec-3',
        topic: 'Low-Level System Design & Design Patterns',
        category: 'System Design',
        difficulty: 'Advanced',
        whyNeededForCompany: `Required to clear the design and architecture round for SDE roles at ${companyName}.`,
        estimatedHours: '20 Hours',
        curatedResources: [
          { title: 'Refactoring Guru - Design Patterns Guide', type: 'Docs/Guide', platform: 'Refactoring Guru', linkOrQuery: 'Factory, Observer, Strategy, Singleton patterns' },
          { title: 'Low Level Design (LLD) Placement Playlist', type: 'Course/Tutorial', platform: 'YouTube (Concept&&Coding / Gaurav Sen)', linkOrQuery: 'LLD Design Parking Lot Java' }
        ],
        targetInterviewQuestions: [
          'Design a Parking Lot System with SOLID principles',
          'Implement a Rate Limiter or Cache with LRU eviction'
        ]
      }
    ],
    duckMotivation: {
      mood: meetsReq ? 'proud' : 'determined',
      greeting: `Quack quack, ${studentProfile.fullName || 'Future Engineer'}!`,
      primaryMessage: meetsReq
        ? `QUACK! You are looking in fantastic shape for ${companyName}! Keep your momentum high, sharpen those edge cases, and that offer letter will be in your hands! 🦆🎓🎉`
        : `QUACK! Don't feel discouraged by the gaps! Every engineer who cracked ${companyName} started exactly where you are today. We have a clear roadmap and I am right here by your side to coach you to victory! Let's get to work! 🦆💪⚡`,
      pepTalks: [
        `Quack! Even ${companyName}'s top senior engineers struggled with Dynamic Programming when they were in B.Tech! Consistency is your secret weapon.`,
        `Don't measure yourself by how many problems you solved today, but how well you understand the patterns! 🦆💡`,
        `You've got the B.Tech spirit in you! Let's turn those weaknesses into your biggest interview flex! 🚀`
      ],
      actionableTodayTip: `Today's Duck Mission: Spend 45 minutes on ONE weakness topic, write clean commented code, and mark your first milestone! 🦆📝`,
      duckSoundQuote: `QUACK! Keep your head up and your code clean! You've got this! 🦆🔥`
    }
  };
}

// Vite middleware & Static serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AI PLACEMENT BUDDY server running on port ${PORT}`);
  });
}

startServer();
