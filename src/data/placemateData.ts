import {
  CodingProblem,
  AptitudeQuizQuestion,
  CompanyDetailedProfile,
  CompanyProfile,
  ResumeAnalysisOutput,
  SkillRadarItem,
  InterviewQuestionItem,
  GamificationState,
  RoadmapStage,
  SkillDiagnosticResult,
  LeaderboardUser,
} from '../types';

export const INITIAL_GAMIFICATION_STATE: GamificationState = {
  xp: 1420,
  level: 'Level 3 (Senior Candidate)',
  streakDays: 7,
  problemsSolved: 23,
  mockInterviewsCompleted: 4,
  quizzesCompleted: 12,
  resumesAnalyzed: 2,
  rank: 14,
  badges: [
    {
      id: 'problem-solver',
      title: 'Problem Solver',
      label: 'Problem Solver',
      icon: '💻',
      description: 'Solved 20+ algorithmic DSA challenges across arrays, trees, and graphs.',
      unlocked: true,
      unlockedAt: 'Yesterday',
    },
    {
      id: 'interview-ace',
      title: 'Interview Ace',
      label: 'Interview Ace',
      icon: '🎯',
      description: 'Scored >85% in technical AI mock interview with senior engineer feedback.',
      unlocked: true,
      unlockedAt: '3 days ago',
    },
    {
      id: 'consistency-king',
      title: 'Consistency King',
      label: 'Consistency King',
      icon: '🔥',
      description: 'Maintained 7+ consecutive days of placement preparation streak.',
      unlocked: true,
      unlockedAt: 'Today',
    },
    {
      id: 'placement-ready',
      title: 'Placement Ready',
      label: 'Placement Ready',
      icon: '🏆',
      description: 'Achieved >75% overall campus placement benchmark score.',
      unlocked: false,
    },
  ],
};

export const INITIAL_GAMIFICATION = INITIAL_GAMIFICATION_STATE;

export const CODING_PROBLEMS: CodingProblem[] = [
  {
    id: 'two-sum',
    title: 'Two Sum',
    difficulty: 'Easy',
    category: 'Arrays',
    acceptanceRate: '53.4%',
    companyTags: ['Google', 'Amazon', 'Microsoft', 'Adobe'],
    description: `Given an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to \`target\`.

You may assume that each input would have exactly one solution, and you may not use the same element twice. You can return the answer in any order.`,
    examples: [
      {
        input: 'nums = [2,7,11,15], target = 9',
        output: '[0,1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].',
      },
      {
        input: 'nums = [3,2,4], target = 6',
        output: '[1,2]',
      },
    ],
    starterCode: {
      cpp: `class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        // Your code here\n        unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
      java: `class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Your code here\n        Map<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int complement = target - nums[i];\n            if (map.containsKey(complement)) {\n                return new int[] { map.get(complement), i };\n            }\n            map.put(nums[i], i);\n        }\n        return new int[]{};\n    }\n}`,
      python: `class Solution:\n    def twoSum(self, nums: List[int], target: int) -> List[int]:\n        # Your code here\n        seen = {}\n        for i, num in enumerate(nums):\n            diff = target - num\n            if diff in seen:\n                return [seen[diff], i]\n            seen[num] = i\n        return []`,
      javascript: `/**\n * @param {number[]} nums\n * @param {number} target\n * @return {number[]}\n */\nfunction twoSum(nums, target) {\n    const seen = new Map();\n    for (let i = 0; i < nums.length; i++) {\n        const diff = target - nums[i];\n        if (seen.has(diff)) return [seen.get(diff), i];\n        seen.set(nums[i], i);\n    }\n    return [];\n}`,
    },
    testCases: [
      { input: '[2, 7, 11, 15], 9', expected: '[0, 1]' },
      { input: '[3, 2, 4], 6', expected: '[1, 2]' },
      { input: '[3, 3], 6', expected: '[0, 1]' },
    ],
    hint: 'Use a Hash Map to store elements and their indices as you iterate. Check if (target - current_num) exists in O(1).',
    aiExplanation:
      'The optimal approach uses a single-pass hash table. In one pass, we look up if the complement already exists in the table. If it does, we immediately return the pair. Time Complexity: O(N), Space Complexity: O(N).',
  },
  {
    id: 'longest-substring',
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'Medium',
    category: 'Strings',
    acceptanceRate: '35.8%',
    companyTags: ['Amazon', 'Microsoft', 'Atlassian', 'Swiggy'],
    description: `Given a string \`s\`, find the length of the longest substring without duplicate characters.`,
    examples: [
      {
        input: 's = "abcabcbb"',
        output: '3',
        explanation: 'The answer is "abc", with the length of 3.',
      },
      {
        input: 's = "bbbbb"',
        output: '1',
      },
    ],
    starterCode: {
      cpp: `class Solution {\npublic:\n    int lengthOfLongestSubstring(string s) {\n        // Sliding window approach\n        unordered_map<char, int> charMap;\n        int maxLen = 0, left = 0;\n        for (int right = 0; right < s.length(); right++) {\n            if (charMap.count(s[right]) && charMap[s[right]] >= left) {\n                left = charMap[s[right]] + 1;\n            }\n            charMap[s[right]] = right;\n            maxLen = max(maxLen, right - left + 1);\n        }\n        return maxLen;\n    }\n};`,
      java: `class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        // Sliding window\n        int n = s.length(), ans = 0;\n        Map<Character, Integer> map = new HashMap<>();\n        for (int j = 0, i = 0; j < n; j++) {\n            if (map.containsKey(s.charAt(j))) {\n                i = Math.max(map.get(s.charAt(j)) + 1, i);\n            }\n            ans = Math.max(ans, j - i + 1);\n            map.put(s.charAt(j), j);\n        }\n        return ans;\n    }\n}`,
      python: `class Solution:\n    def lengthOfLongestSubstring(self, s: str) -> int:\n        char_index = {}\n        left = 0\n        max_len = 0\n        for right, char in enumerate(s):\n            if char in char_index and char_index[char] >= left:\n                left = char_index[char] + 1\n            char_index[char] = right\n            max_len = max(max_len, right - left + 1)\n        return max_len`,
      javascript: `function lengthOfLongestSubstring(s) {\n    let map = new Map();\n    let maxLen = 0, left = 0;\n    for (let right = 0; right < s.length; right++) {\n        if (map.has(s[right]) && map.get(s[right]) >= left) {\n            left = map.get(s[right]) + 1;\n        }\n        map.set(s[right], right);\n        maxLen = Math.max(maxLen, right - left + 1);\n    }\n    return maxLen;\n}`,
    },
    testCases: [
      { input: '"abcabcbb"', expected: '3' },
      { input: '"bbbbb"', expected: '1' },
      { input: '"pwwkew"', expected: '3' },
    ],
    hint: 'Use the two-pointer sliding window technique. Expand right until a duplicate is hit, then shift left pointer past the duplicate.',
    aiExplanation:
      'We maintain a sliding window [left, right] of unique characters using a hash map storing the last seen index of each character. Time: O(N), Space: O(min(N, charset size)).',
  },
  {
    id: 'course-schedule',
    title: 'Course Schedule (Cycle Detection)',
    difficulty: 'Medium',
    category: 'Graphs',
    acceptanceRate: '47.1%',
    companyTags: ['Google', 'Microsoft', 'Uber'],
    description: `There are a total of \`numCourses\` courses you have to take, labeled from \`0\` to \`numCourses - 1\`. You are given an array \`prerequisites\` where \`prerequisites[i] = [ai, bi]\` indicates that you must take course \`bi\` first if you want to take course \`ai\`. Return \`true\` if you can finish all courses, or \`false\` if a cyclic dependency exists.`,
    examples: [
      {
        input: 'numCourses = 2, prerequisites = [[1,0]]',
        output: 'true',
      },
      {
        input: 'numCourses = 2, prerequisites = [[1,0],[0,1]]',
        output: 'false',
        explanation: 'There is a cycle between course 0 and course 1.',
      },
    ],
    starterCode: {
      cpp: `class Solution {\npublic:\n    bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {\n        // Kahn's algorithm (Topological sort BFS)\n        vector<int> inDegree(numCourses, 0);\n        vector<vector<int>> adj(numCourses);\n        for (auto& p : prerequisites) {\n            adj[p[1]].push_back(p[0]);\n            inDegree[p[0]]++;\n        }\n        queue<int> q;\n        for (int i = 0; i < numCourses; i++) if (inDegree[i] == 0) q.push(i);\n        int visited = 0;\n        while (!q.empty()) {\n            int curr = q.front(); q.pop();\n            visited++;\n            for (int neighbor : adj[curr]) {\n                if (--inDegree[neighbor] == 0) q.push(neighbor);\n            }\n        }\n        return visited == numCourses;\n    }\n};`,
      java: `class Solution {\n    public boolean canFinish(int numCourses, int[][] prerequisites) {\n        int[] inDegree = new int[numCourses];\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());\n        for (int[] p : prerequisites) {\n            adj.get(p[1]).add(p[0]);\n            inDegree[p[0]]++;\n        }\n        Queue<Integer> q = new LinkedList<>();\n        for (int i = 0; i < numCourses; i++) if (inDegree[i] == 0) q.offer(i);\n        int count = 0;\n        while (!q.isEmpty()) {\n            int node = q.poll();\n            count++;\n            for (int next : adj.get(node)) {\n                if (--inDegree[next] == 0) q.offer(next);\n            }\n        }\n        return count == numCourses;\n    }\n}`,
      python: `class Solution:\n    def canFinish(self, numCourses: int, prerequisites: List[List[int]]) -> bool:\n        from collections import deque, defaultdict\n        adj = defaultdict(list)\n        in_degree = [0] * numCourses\n        for dest, src in prerequisites:\n            adj[src].append(dest)\n            in_degree[dest] += 1\n        queue = deque([i for i in range(numCourses) if in_degree[i] == 0])\n        visited = 0\n        while queue:\n            curr = queue.popleft()\n            visited += 1\n            for nxt in adj[curr]:\n                in_degree[nxt] -= 1\n                if in_degree[nxt] == 0:\n                    queue.append(nxt)\n        return visited == numCourses`,
      javascript: `function canFinish(numCourses, prerequisites) {\n    const inDegree = new Array(numCourses).fill(0);\n    const adj = Array.from({ length: numCourses }, () => []);\n    for (const [dest, src] of prerequisites) {\n        adj[src].push(dest);\n        inDegree[dest]++;\n    }\n    const queue = [];\n    for (let i = 0; i < numCourses; i++) {\n        if (inDegree[i] === 0) queue.push(i);\n    }\n    let count = 0;\n    while (queue.length) {\n        const curr = queue.shift();\n        count++;\n        for (const next of adj[curr]) {\n            if (--inDegree[next] === 0) queue.push(next);\n        }\n    }\n    return count === numCourses;\n}`,
    },
    testCases: [
      { input: '2, [[1, 0]]', expected: 'true' },
      { input: '2, [[1, 0], [0, 1]]', expected: 'false' },
    ],
    hint: 'Model as a directed graph. A valid course schedule exists if and only if the graph has NO directed cycles. Use Kahn\'s algorithm or 3-state DFS.',
    aiExplanation:
      'Kahn\'s Algorithm computes in-degrees of each course. Courses with in-degree 0 can be taken immediately. Decrement in-degrees of dependents. If all courses are processed, no cycle exists. Time: O(V + E), Space: O(V + E).',
  },
  {
    id: 'coin-change',
    title: 'Coin Change (Min Coins)',
    difficulty: 'Medium',
    category: 'Dynamic Programming',
    acceptanceRate: '42.9%',
    companyTags: ['Amazon', 'Microsoft', 'Goldman Sachs'],
    description: `You are given an integer array \`coins\` representing coins of different denominations and an integer \`amount\` representing a total amount of money. Return the fewest number of coins that you need to make up that amount. If that amount cannot be made up by any combination of the coins, return \`-1\`.`,
    examples: [
      { input: 'coins = [1,2,5], amount = 11', output: '3', explanation: '11 = 5 + 5 + 1' },
      { input: 'coins = [2], amount = 3', output: '-1' },
    ],
    starterCode: {
      cpp: `class Solution {\npublic:\n    int coinChange(vector<int>& coins, int amount) {\n        vector<int> dp(amount + 1, amount + 1);\n        dp[0] = 0;\n        for (int i = 1; i <= amount; ++i) {\n            for (int c : coins) {\n                if (i - c >= 0) dp[i] = min(dp[i], dp[i - c] + 1);\n            }\n        }\n        return dp[amount] > amount ? -1 : dp[amount];\n    }\n};`,
      java: `class Solution {\n    public int coinChange(int[] coins, int amount) {\n        int[] dp = new int[amount + 1];\n        Arrays.fill(dp, amount + 1);\n        dp[0] = 0;\n        for (int i = 1; i <= amount; i++) {\n            for (int c : coins) {\n                if (i - c >= 0) dp[i] = Math.min(dp[i], dp[i - c] + 1);\n            }\n        }\n        return dp[amount] > amount ? -1 : dp[amount];\n    }\n}`,
      python: `class Solution:\n    def coinChange(self, coins: List[int], amount: int) -> int:\n        dp = [float('inf')] * (amount + 1)\n        dp[0] = 0\n        for coin in coins:\n            for i in range(coin, amount + 1):\n                dp[i] = min(dp[i], dp[i - coin] + 1)\n        return dp[amount] if dp[amount] != float('inf') else -1`,
      javascript: `function coinChange(coins, amount) {\n    const dp = new Array(amount + 1).fill(Infinity);\n    dp[0] = 0;\n    for (const c of coins) {\n        for (let i = c; i <= amount; i++) {\n            dp[i] = Math.min(dp[i], dp[i - c] + 1);\n        }\n    }\n    return dp[amount] === Infinity ? -1 : dp[amount];\n}`,
    },
    testCases: [
      { input: '[1, 2, 5], 11', expected: '3' },
      { input: '[2], 3', expected: '-1' },
      { input: '[1], 0', expected: '0' },
    ],
    hint: 'Build bottom-up DP table where dp[x] represents min coins needed for sum x. dp[x] = min(dp[x - c] + 1).',
    aiExplanation:
      'Unbounded knapsack formulation. We initialize dp array of size amount + 1 with infinity, dp[0] = 0. Iterate through all amounts and coin values. Time Complexity: O(amount * len(coins)), Space: O(amount).',
  },
  {
    id: 'reverse-linked-list',
    title: 'Reverse Linked List',
    difficulty: 'Easy',
    category: 'Linked List',
    acceptanceRate: '75.2%',
    companyTags: ['Adobe', 'TCS Digital', 'Microsoft'],
    description: `Given the head of a singly linked list, reverse the list, and return the reversed list.`,
    examples: [
      { input: 'head = [1,2,3,4,5]', output: '[5,4,3,2,1]' },
    ],
    starterCode: {
      cpp: `/**\n * Definition for singly-linked list.\n * struct ListNode {\n *     int val;\n *     ListNode *next;\n * };\n */\nclass Solution {\npublic:\n    ListNode* reverseList(ListNode* head) {\n        ListNode* prev = nullptr;\n        ListNode* curr = head;\n        while (curr) {\n            ListNode* nextTemp = curr->next;\n            curr->next = prev;\n            prev = curr;\n            curr = nextTemp;\n        }\n        return prev;\n    }\n};`,
      java: `class Solution {\n    public ListNode reverseList(ListNode head) {\n        ListNode prev = null;\n        ListNode curr = head;\n        while (curr != null) {\n            ListNode next = curr.next;\n            curr.next = prev;\n            prev = curr;\n            curr = next;\n        }\n        return prev;\n    }\n}`,
      python: `class Solution:\n    def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]:\n        prev = None\n        curr = head\n        while curr:\n            next_temp = curr.next\n            curr.next = prev\n            prev = curr\n            curr = next_temp\n        return prev`,
      javascript: `function reverseList(head) {\n    let prev = null;\n    let curr = head;\n    while (curr !== null) {\n        const next = curr.next;\n        curr.next = prev;\n        prev = curr;\n        curr = next;\n    }\n    return prev;\n}`,
    },
    testCases: [
      { input: '[1, 2, 3, 4, 5]', expected: '[5, 4, 3, 2, 1]' },
      { input: '[1, 2]', expected: '[2, 1]' },
    ],
    hint: 'Maintain three pointers: prev, curr, and next. Invert the curr.next arrow to point to prev at each node.',
    aiExplanation:
      'Iterative pointer manipulation in O(1) auxiliary space. At each step, preserve next node, update curr.next to prev, then advance prev and curr. Time: O(N), Space: O(1).',
  },
];

export const APTITUDE_QUESTIONS: AptitudeQuizQuestion[] = [
  {
    id: 'apt-1',
    category: 'Quantitative',
    topic: 'Time & Work',
    question: 'A can complete a task in 12 days and B in 16 days. If they work together with C, they finish in 4 days. In how many days can C alone finish the work?',
    options: ['8 days', '9.6 days', '10 days', '12 days'],
    correctIndex: 1,
    explanation:
      "1/C = 1/Total - (1/A + 1/B) = 1/4 - (1/12 + 1/16) = 1/4 - 7/48 = 5/48. Therefore, C alone takes 48/5 = 9.6 days.",
    shortcutFormula: 'Work Rate = 1/Time. C_rate = Total_rate - (A_rate + B_rate)',
  },
  {
    id: 'apt-2',
    category: 'Quantitative',
    topic: 'Speed, Time & Distance',
    question: 'A train 180 meters long is traveling at 72 km/h. How many seconds will it take to completely pass an electric pole?',
    options: ['7 seconds', '9 seconds', '10 seconds', '12.5 seconds'],
    correctIndex: 1,
    explanation:
      "Convert speed to m/s: 72 * (5/18) = 20 m/s. Time = Distance / Speed = 180 / 20 = 9 seconds.",
    shortcutFormula: 'km/h to m/s multiply by 5/18. Time = Length / Speed',
  },
  {
    id: 'apt-3',
    category: 'Logical',
    topic: 'Syllogism & Deductive Reasoning',
    question: 'Statements: All developers are problem solvers. Some problem solvers are gamers.\nConclusions:\nI. Some developers are gamers.\nII. Some gamers are problem solvers.',
    options: [
      'Only Conclusion I follows',
      'Only Conclusion II follows',
      'Both follow',
      'Neither follows',
    ],
    correctIndex: 1,
    explanation:
      "'Some problem solvers are gamers' can be directly converted into 'Some gamers are problem solvers' (Particular affirmative conversion). However, developers and gamers have no definite overlap guaranteed.",
    shortcutFormula: 'Conversion of "Some A are B" yields "Some B are A".',
  },
  {
    id: 'apt-4',
    category: 'Logical',
    topic: 'Blood Relations',
    question: "Pointing to a photograph of a boy, Suresh said, 'He is the son of the only son of my mother.' How is Suresh related to that boy?",
    options: ['Brother', 'Uncle', 'Father', 'Cousin'],
    correctIndex: 2,
    explanation:
      "Suresh's mother's only son is Suresh himself. The boy is the son of Suresh. Hence, Suresh is the father.",
    shortcutFormula: 'Deconstruct from inside out: Mother\'s only son = Myself.',
  },
  {
    id: 'apt-5',
    category: 'Verbal',
    topic: 'Sentence Correction & Grammar',
    question: "Choose the correct sentence:\n'Neither the software engineer nor the team leads _____ ready to deploy the service.'",
    options: ['were', 'was', 'is', 'are'],
    correctIndex: 0,
    explanation:
      "When using 'Neither... nor', the verb agrees with the closer subject. 'Team leads' is plural, so the plural verb 'were' is required.",
    shortcutFormula: 'Rule of Proximity: Verb agrees with the noun closest to it.',
  },
  {
    id: 'apt-6',
    category: 'Time-Based',
    topic: 'Rapid Speed Math',
    question: 'What is 35% of 240 plus 15% of 160?',
    options: ['98', '108', '112', '118'],
    correctIndex: 1,
    explanation:
      "35% of 240 = (30% + 5%) = 72 + 12 = 84. 15% of 160 = (10% + 5%) = 16 + 8 = 24. Total = 84 + 24 = 108.",
    shortcutFormula: 'Split percentage into 10% base components for instant mental math.',
  },
];

export const COMPANY_PLAYBOOKS: CompanyDetailedProfile[] = [
  {
    id: 'google',
    name: 'Google',
    brandColor: '#4285F4',
    logo: '🌐',
    roles: ['Software Engineer (L3)', 'Associate Product Manager', 'Cloud Engineer'],
    difficulty: 'Very High',
    expectedSkills: ['Advanced Data Structures', 'Graph Algorithms', 'Dynamic Programming', 'Scalable System Design', 'Clean Code'],
    frequentlyAskedTopics: ['Dynamic Programming with Bitmask', 'Trie & Segment Trees', 'Concurrency & Locks', 'Distributed Caching'],
    typicalPackage: '₹34 - 55 LPA',
    tier: 'Product / FAANG',
    interviewRounds: [
      'Round 1: Online Coding Screen (2 Medium-Hard LeetCode problems, 60 mins)',
      'Round 2: Data Structures & Algorithms Deep Dive (Optimized complexities, 45 mins)',
      'Round 3: Advanced Problem Solving & Code Cleanliness (45 mins)',
      'Round 4: Googleyness, Culture, Ethics & Leadership (45 mins)',
    ],
    preparationRoadmap: [
      'Week 1-2: Master Binary Search, BFS/DFS, Trees, and Graph Cycle Algorithms',
      'Week 3: Advanced DP & Two Pointers on competitive problem sets',
      'Week 4: Mock interviews emphasizing speaking your thought process aloud',
    ],
    topQuestions: [
      'Median of Two Sorted Arrays (O(log(min(m,n))))',
      'Design Search Autocomplete System with Trie and Priority Queue',
      'Word Ladder II (Shortest transformation sequence BFS)',
    ],
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    brandColor: '#00A4EF',
    logo: '🪟',
    roles: ['Software Development Engineer', 'Cloud Solution Architect'],
    difficulty: 'High',
    expectedSkills: ['C++ / C# / Java', 'OOPs Design Patterns', 'Trees & BST', 'OS Multithreading', 'System Design'],
    frequentlyAskedTopics: ['Binary Search Trees', 'LRU Cache Design', 'Thread Safety & Mutexes', 'Database Indexing B-Trees'],
    typicalPackage: '₹28 - 45 LPA',
    tier: 'Product / Tier-1',
    interviewRounds: [
      'Round 1: Codility Online Assessment (3 algorithmic problems, 90 mins)',
      'Round 2: Technical Round 1 - Data Structures (Linked list, Trees, Stacks)',
      'Round 3: Technical Round 2 - Low-Level Design & OOP (Design a Parking Lot / Elevator)',
      'Round 4: AA / Director Round - Behavioral + High-Level Cloud Architecture',
    ],
    preparationRoadmap: [
      'Week 1: Object-Oriented Design patterns (Factory, Singleton, Observer)',
      'Week 2: Tree traversals, LCA, Serialization & Deserialization',
      'Week 3: Operating System concepts (Paging, Virtual Memory, Deadlocks)',
    ],
    topQuestions: [
      'LRU Cache implementation with Doubly Linked List + HashMap',
      'Serialize and Deserialize Binary Tree',
      'Design an In-Memory File System with permissions',
    ],
  },
  {
    id: 'amazon',
    name: 'Amazon',
    brandColor: '#FF9900',
    logo: '📦',
    roles: ['SDE-1 (AWS / Retail)', 'Data Engineer'],
    difficulty: 'High',
    expectedSkills: ['14 Leadership Principles', 'BFS / DFS Graph Traversal', 'Heap / PriorityQueue', 'OOP Design', 'REST Microservices'],
    frequentlyAskedTopics: ['Top K Frequent Elements', 'Course Schedule', 'Rotting Oranges', 'Customer Obsession STAR Stories'],
    typicalPackage: '₹28 - 48 LPA',
    tier: 'Product / FAANG',
    interviewRounds: [
      'Round 1: Online Assessment (2 Coding + Work Simulation + Work Style Assessment)',
      'Round 2: DSA Round + 2 Leadership Principles (STAR format)',
      'Round 3: DSA / Object-Oriented Design + 2 Leadership Principles',
      'Round 4: Bar Raiser Round (Strict evaluation on cultural bar and engineering rigor)',
    ],
    preparationRoadmap: [
      'Week 1: Memorize & write 2 STAR stories for each of the 14 Leadership Principles',
      'Week 2: Priority Queues, Sliding Window, and Graph Island counting problems',
      'Week 3: Low-Level Design (Locker system, Vending machine) with SOLID principles',
    ],
    topQuestions: [
      'Number of Islands / Rotting Oranges (Grid BFS)',
      'Design Amazon Locker Delivery System',
      'Reorganize String using Max Heap',
    ],
  },
  {
    id: 'atlassian',
    name: 'Atlassian',
    brandColor: '#0052CC',
    logo: '🔷',
    roles: ['Software Engineer', 'Site Reliability Engineer'],
    difficulty: 'High',
    expectedSkills: ['Clean Production-Quality Code', 'Concurrency', 'SOLID Principles', 'Unit Testing', 'Values Fit'],
    frequentlyAskedTopics: ['Rate Limiter', 'Snake Game', 'Concurrent Task Runner', 'Clean Code Style'],
    typicalPackage: '₹32 - 58 LPA',
    tier: 'Product / Tier-1',
    interviewRounds: [
      'Round 1: HackerRank OA (Data structures and clean coding)',
      'Round 2: Data Structures & Algorithms pairing session',
      'Round 3: System Design & Architecture (Scalable APIs, Event-Driven)',
      'Round 4: Values & Behavioral Round (Open company, no bullshit)',
    ],
    preparationRoadmap: [
      'Week 1: Writing clean, testable code with edge cases covered in IDE',
      'Week 2: Concurrency, async programming, and thread pools',
      'Week 3: Microservice architecture and idempotency',
    ],
    topQuestions: [
      'Design a Rate Limiter (Token Bucket / Sliding Window Log)',
      'File System Directory Size Aggregator',
      'Implement a Thread-Safe In-Memory Key-Value Store with TTL',
    ],
  },
  {
    id: 'swiggy',
    name: 'Swiggy',
    brandColor: '#FC8019',
    logo: '🛵',
    roles: ['Associate Software Engineer', 'Backend SDE'],
    difficulty: 'High',
    expectedSkills: ['Java / Golang / Node.js', 'Redis Caching', 'PostgreSQL / MySQL', 'Kafka', 'System Design'],
    frequentlyAskedTopics: ['Geohash & Proximity Search', 'Order State Machine', 'Redis Distributed Locks'],
    typicalPackage: '₹22 - 36 LPA',
    tier: 'Hypergrowth Tech',
    interviewRounds: [
      'Round 1: Machine Coding / Problem Solving (2 hours live coding in IDE)',
      'Round 2: Low-Level Design & Core CS (DBMS transactions, indexing)',
      'Round 3: Hiring Manager & Culture Round',
    ],
    preparationRoadmap: [
      'Week 1: Machine coding practice (Design Splitwise / BookMyShow core logic)',
      'Week 2: Database normalization, indexing B+ trees, and SQL queries',
      'Week 3: Redis caching strategies and message queues',
    ],
    topQuestions: [
      'Design a Real-Time Delivery Partner Matching Engine',
      'Implement an In-Memory Order State Machine with transition validations',
      'Detect cycle in directed graph with topological sort',
    ],
  },
  {
    id: 'tcs-digital',
    name: 'TCS Digital / Prime',
    brandColor: '#0070AD',
    logo: '🏢',
    roles: ['System Engineer - Digital Cadre', 'Prime Developer'],
    difficulty: 'Moderate',
    expectedSkills: ['Core Java / Python / C++', 'SQL Queries', 'Aptitude & Reasoning', 'Basics of Cloud & AI'],
    frequentlyAskedTopics: ['String Manipulation', 'Basic Matrix Operations', 'SQL Joins & Group By', 'OOP Concepts'],
    typicalPackage: '₹7.5 - 11 LPA',
    tier: 'Service / Prime Recruiter',
    interviewRounds: [
      'Round 1: TCS NQT (Quantitative Aptitude, Reasoning, Verbal + Advanced Coding)',
      'Round 2: Technical Interview (Core CS, B.Tech Final Year project walkthrough)',
      'Round 3: HR & Managerial Interview',
    ],
    preparationRoadmap: [
      'Week 1: Fast aptitude shortcuts and speed math drill',
      'Week 2: Array rotations, prime numbers, palindrome, and SQL Joins',
      'Week 3: Explain your B.Tech project architecture clearly with confidence',
    ],
    topQuestions: [
      'Find Second Largest Element without sorting',
      'SQL Query to find Nth Highest Salary using DENSE_RANK()',
      'Explain OOP 4 Pillars with real-world automobile class analogy',
    ],
  },
];

export const MOCK_INTERVIEW_QUESTIONS: Record<string, InterviewQuestionItem[]> = {
  'SDE-1': [
    {
      id: 'sde-1',
      question: 'Can you explain the internal working of a HashMap, how hash collisions are resolved, and what happens in Java 8 when a bucket size exceeds 8 elements?',
      category: 'Core CS & OOP',
      expectedKeyPoints: [
        'Hashing function and index calculation: hash(key) % capacity',
        'Separate chaining with LinkedList vs Open Addressing',
        'Java 8 treeification: converts LinkedList to Red-Black Tree when threshold reaches TREEIFY_THRESHOLD (8) to reduce lookup from O(N) to O(log N)',
        'Load factor (default 0.75) and rehashing with doubled capacity',
      ],
    },
    {
      id: 'sde-2',
      question: 'Walk me through how you would detect a cycle in a directed graph versus an undirected graph, and explain the time complexity.',
      category: 'DSA & Algorithms',
      expectedKeyPoints: [
        'Directed graph: Kahn’s Algorithm (Topological Sort / In-Degree) or DFS with 3-state coloring (White, Gray, Black)',
        'Undirected graph: Disjoint Set Union (Union-Find) or standard BFS/DFS checking if visited node is not the immediate parent',
        'Time Complexity: O(V + E) and Space Complexity: O(V)',
      ],
    },
    {
      id: 'sde-3',
      question: 'Explain the difference between Optimistic Locking and Pessimistic Locking in database transactions, and give an example of when you would prefer each.',
      category: 'Core CS & OOP',
      expectedKeyPoints: [
        'Pessimistic locking: locks records at the start (SELECT FOR UPDATE); prevents conflicts in high-contention write-heavy scenarios (e.g. inventory ticketing)',
        'Optimistic locking: checks version/timestamp at commit time; ideal for low-contention read-heavy systems (e.g. updating profile bio)',
        'Trade-offs between throughput, deadlocks, and retry overhead',
      ],
    },
  ],
  'Full Stack': [
    {
      id: 'fs-1',
      question: 'How does the React reconciliation algorithm and Virtual DOM work, and why is using array index as a key considered an anti-pattern for dynamic lists?',
      category: 'Live Problem Solving',
      expectedKeyPoints: [
        'Virtual DOM representation as lightweight JS tree in memory',
        'Diffing algorithm heuristics: O(N) instead of O(N^3) by checking element types and keys',
        'Using index as keys causes incorrect state retention when items are reordered, inserted, or deleted, leading to DOM mutation bugs',
      ],
    },
    {
      id: 'fs-2',
      question: 'How do you secure a REST API against common vulnerabilities like CSRF, XSS, and SQL Injection?',
      category: 'System Design',
      expectedKeyPoints: [
        'XSS: sanitize inputs, use HttpOnly cookies, Content Security Policy (CSP)',
        'CSRF: SameSite=Strict cookies, Anti-CSRF tokens in headers for state-changing requests',
        'SQL Injection: parameterized queries, ORM prepared statements, least privilege database users',
      ],
    },
  ],
  'Frontend': [
    {
      id: 'fe-1',
      question: 'Explain the JavaScript Event Loop, microtasks vs macrotasks, and what order `console.log`, `Promise.resolve()`, and `setTimeout` execute in.',
      category: 'Core CS & OOP',
      expectedKeyPoints: [
        'Call Stack execution of synchronous code',
        'Microtask queue (Promises, queueMicrotask) has higher priority than Macrotask queue (setTimeout, setInterval, I/O)',
        'Microtasks run to completion after current stack frame finishes before any macrotask is picked',
      ],
    },
  ],
};

export const INITIAL_RESUME_ANALYSIS: ResumeAnalysisOutput = {
  overallScore: 86,
  atsCompatibility: 91,
  detectedSkills: [
    'Data Structures & Algorithms',
    'Java',
    'Spring Boot',
    'React.js',
    'TypeScript',
    'Docker',
    'AWS (S3, EC2)',
    'PostgreSQL',
    'Git',
    'REST APIs',
  ],
  missingSkills: [
    'Kafka / Event Streaming',
    'Kubernetes basics',
    'CI/CD GitHub Actions',
    'System Design Microservices documentation',
  ],
  strengths: [
    'Strong quantifiable project metrics (e.g. "reduced latency by 32%")',
    'Clean, single-column ATS-friendly layout with readable section headings',
    'Clear GitHub repository and live deployment URLs included',
    'Strong B.Tech academic track record (CGPA 8.8+)',
  ],
  improvementSuggestions: [
    'Replace passive verbs with strong action verbs (e.g. change "Assisted in building" to "Architected and deployed")',
    'Add an explicit Skills category breakdown: Languages, Frameworks, Databases, Cloud & DevOps',
    'Include competitive programming rating (e.g. LeetCode Knight, CodeChef 4-star) in header',
  ],
  bulletRewrites: [
    {
      original: 'Worked on the backend of an e-commerce website using Spring Boot and MySQL.',
      improved:
        'Engineered high-concurrency microservices using Spring Boot & Redis, cutting checkout API latency by 45% for 10K+ concurrent users.',
      impactReason: 'Adds measurable metrics, mentions Redis caching, and highlights scale.',
    },
    {
      original: 'Helped implement frontend components with React.',
      improved:
        'Designed modular UI component library in React & TypeScript, boosting Lighthouse performance score from 68 to 96.',
      impactReason: 'Demonstrates modern TypeScript usage and measurable web performance impact.',
    },
  ],
};

export const SKILL_RADAR_DATA: SkillRadarItem[] = [
  { subject: 'Data Structures & Algorithms', score: 84, targetScore: 90, benchmarkScore: 72, verdict: 'Strong' },
  { subject: 'Programming & Clean Code', score: 88, targetScore: 85, benchmarkScore: 70, verdict: 'Strong' },
  { subject: 'Database Systems (DBMS & SQL)', score: 79, targetScore: 85, benchmarkScore: 68, verdict: 'Average' },
  { subject: 'Operating Systems & Concurrency', score: 74, targetScore: 80, benchmarkScore: 65, verdict: 'Needs Work' },
  { subject: 'Computer Networks & Security', score: 71, targetScore: 80, benchmarkScore: 62, verdict: 'Needs Work' },
  { subject: 'Aptitude & Logical Reasoning', score: 85, targetScore: 85, benchmarkScore: 75, verdict: 'Strong' },
  { subject: 'Technical Communication', score: 82, targetScore: 88, benchmarkScore: 70, verdict: 'Strong' },
];

export const LEADERBOARD_PEERS = [
  { rank: 1, name: 'Tanvi Agarwal', college: 'IIT Delhi', xp: 3450, streak: 28, solved: 84, badge: '🏆 Top Performer', avatar: '👩‍💻' },
  { rank: 2, name: 'Karthik Rao', college: 'NIT Trichy', xp: 3120, streak: 21, solved: 76, badge: '💻 50 Problems', avatar: '👨‍💻' },
  { rank: 3, name: 'Ananya Deshmukh', college: 'BITS Pilani', xp: 2890, streak: 18, solved: 68, badge: '🎯 Interview Master', avatar: '👩‍🔬' },
  { rank: 4, name: 'Rohan Sharma', college: 'IIIT Hyderabad', xp: 2640, streak: 14, solved: 62, badge: '🔥 7 Day Streak', avatar: '🧑‍💻' },
  { rank: 5, name: 'Sneha Patel', college: 'DTU Delhi', xp: 2380, streak: 12, solved: 55, badge: '💻 50 Problems', avatar: '👩‍💼' },
  { rank: 14, name: 'Alex Chen (You)', college: 'NIT Karnataka', xp: 1420, streak: 7, solved: 23, badge: '🔥 7 Day Streak', isCurrentUser: true, avatar: '🎓' },
  { rank: 15, name: 'Vikram Joshi', college: 'COEP Pune', xp: 1390, streak: 6, solved: 22, badge: '🔥 7 Day Streak', avatar: '👨‍🎓' },
];

export const LEADERBOARD_STUDENTS: LeaderboardUser[] = [
  {
    id: 'u-1',
    rank: 1,
    name: 'Tanvi Agarwal',
    college: 'IIT Delhi (CSE)',
    avatar: '👩‍💻',
    problemsSolved: 84,
    streakDays: 28,
    xp: 3450,
  },
  {
    id: 'u-2',
    rank: 2,
    name: 'Karthik Rao',
    college: 'NIT Trichy (CSE)',
    avatar: '👨‍💻',
    problemsSolved: 76,
    streakDays: 21,
    xp: 3120,
  },
  {
    id: 'u-3',
    rank: 3,
    name: 'Ananya Deshmukh',
    college: 'BITS Pilani (ECE)',
    avatar: '👩‍🔬',
    problemsSolved: 68,
    streakDays: 18,
    xp: 2890,
  },
  {
    id: 'u-4',
    rank: 4,
    name: 'Rohan Sharma',
    college: 'IIIT Hyderabad (IT)',
    avatar: '👨‍🚀',
    problemsSolved: 62,
    streakDays: 14,
    xp: 2640,
  },
  {
    id: 'u-5',
    rank: 5,
    name: 'Sneha Patel',
    college: 'DTU Delhi (Software)',
    avatar: '👩‍🎓',
    problemsSolved: 55,
    streakDays: 12,
    xp: 2380,
  },
  {
    id: 'u-curr',
    rank: 14,
    name: 'Alex Chen (You)',
    college: 'NIT Karnataka (NITK Surathkal)',
    avatar: '🚀',
    problemsSolved: 23,
    streakDays: 7,
    xp: 1420,
    isCurrentUser: true,
  },
  {
    id: 'u-15',
    rank: 15,
    name: 'Vikram Joshi',
    college: 'COEP Pune (Comp)',
    avatar: '💻',
    problemsSolved: 22,
    streakDays: 6,
    xp: 1390,
  },
];

export const COMPANY_PROFILES: CompanyProfile[] = [
  {
    id: 'google',
    name: 'Google',
    logo: '🌐',
    roleTitle: 'Software Engineer - University Graduate (L3)',
    difficulty: 'Very High',
    hiringProcess: [
      {
        roundName: 'Round 1: Online Assessment (OA)',
        duration: '90 mins',
        description: '2 Algorithmic DSA problems on Google Online Challenge (CodeSignal / HackerEarth). Focus on Graphs, Trees, and DP.',
      },
      {
        roundName: 'Round 2: Technical Interview 1 (DSA)',
        duration: '45 mins',
        description: 'Deep problem-solving with senior Google SDE on Google Docs/Meet. Focus on clean code, edge cases, and runtime analysis.',
      },
      {
        roundName: 'Round 3: Technical Interview 2 (DSA & Architecture)',
        duration: '45 mins',
        description: 'Complex algorithmic question with multiple follow-ups, memory scaling, and concurrency trade-offs.',
      },
      {
        roundName: 'Round 4: Googleyness & Leadership',
        duration: '45 mins',
        description: 'Behavioral scenarios, handling ambiguous technical requirements, teamwork, bias to action, and psychological safety.',
      },
    ],
    examPattern: {
      duration: '90 Minutes',
      platform: 'Google Internal Assessment System',
      negativeMarking: 'No negative marking',
      sections: [
        { sectionName: 'Section 1: Data Structures & Algorithms (Advanced)', questions: 2, duration: '90 mins' },
      ],
    },
    frequentCodingQuestions: [
      { title: 'Word Ladder II (BFS Shortest Path)', difficulty: 'Hard', category: 'Graphs / BFS', frequency: '94%' },
      { title: 'Median of Two Sorted Arrays', difficulty: 'Hard', category: 'Binary Search', frequency: '89%' },
      { title: 'Serialize and Deserialize Binary Tree', difficulty: 'Hard', category: 'Trees', frequency: '85%' },
      { title: 'LRU Cache Implementation', difficulty: 'Medium', category: 'Design / HashMap', frequency: '92%' },
    ],
    interviewExperiences: [
      {
        candidateName: 'Aditya Mehta',
        role: 'SWE L3 (Off-Campus / On-Campus Pool)',
        batchYear: '2025 Batch',
        verdict: 'Selected (Offered ₹48 LPA Package)',
        summary: 'Google values how you think aloud. I spent the first 10 minutes discussing brute force, then optimized to O(N log K) using a Min-Heap. The interviewer was super friendly and guided me through 2 edge cases.',
        tips: 'Never jump into code immediately. Ask clarifying questions on constraints (can numbers be negative? array size limits?) and state space/time Big-O upfront.',
      },
    ],
    syllabusWeightage: [
      { topic: 'Dynamic Programming & Recursion', weightage: 30 },
      { topic: 'Graphs & Trees (BFS, DFS, Dijkstra)', weightage: 35 },
      { topic: 'Arrays, Strings & Two Pointers', weightage: 20 },
      { topic: 'System Scalability & Concurrency', weightage: 15 },
    ],
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    logo: '🪟',
    roleTitle: 'Software Engineer (SDE-1)',
    difficulty: 'High',
    hiringProcess: [
      {
        roundName: 'Round 1: Microsoft Codility OA',
        duration: '80 mins',
        description: '3 Coding questions testing array transformations, string parsing, and tree traversal with strict time limits.',
      },
      {
        roundName: 'Round 2: Technical Interview 1',
        duration: '60 mins',
        description: 'DSA problem solving + Core CS fundamentals (OS memory allocation, virtual memory, threads vs processes).',
      },
      {
        roundName: 'Round 3: Technical Interview 2',
        duration: '60 mins',
        description: 'Data structures + Low-Level Design (LLD). Designing an elevator system or parking lot with OOP patterns.',
      },
      {
        roundName: 'Round 4: AA / Director Round',
        duration: '45 mins',
        description: 'System design overview, culture fit, past project deep dive, and alignment with Microsoft growth mindset.',
      },
    ],
    examPattern: {
      duration: '80 Minutes',
      platform: 'Codility',
      negativeMarking: 'No negative marking',
      sections: [
        { sectionName: 'Algorithmic Problem Solving', questions: 3, duration: '80 mins' },
      ],
    },
    frequentCodingQuestions: [
      { title: 'Reverse Nodes in k-Group', difficulty: 'Hard', category: 'Linked Lists', frequency: '88%' },
      { title: 'Binary Tree Right Side View', difficulty: 'Medium', category: 'Trees', frequency: '91%' },
      { title: 'Design In-Memory File System', difficulty: 'Hard', category: 'Trie / OOP', frequency: '82%' },
      { title: 'Course Schedule (Cycle Detection)', difficulty: 'Medium', category: 'Graphs', frequency: '87%' },
    ],
    interviewExperiences: [
      {
        candidateName: 'Rhea Sen',
        role: 'SDE-1 (Campus Hire)',
        batchYear: '2025 Batch',
        verdict: 'Selected (Offered ₹44 LPA Package)',
        summary: 'In Round 2, I was asked to write a thread-safe Singleton and implement a tree serialization. Having strong OOP fundamentals and demonstrating test cases without being prompted created a very strong impression.',
        tips: 'Focus heavily on Tree traversals and write clean modular code with descriptive variable names.',
      },
    ],
    syllabusWeightage: [
      { topic: 'Trees, BST & Binary Search', weightage: 30 },
      { topic: 'Linked Lists & Arrays', weightage: 25 },
      { topic: 'OOP & System Architecture', weightage: 25 },
      { topic: 'Operating Systems & DBMS', weightage: 20 },
    ],
  },
  {
    id: 'amazon',
    name: 'Amazon',
    logo: '📦',
    roleTitle: 'Software Development Engineer I (SDE-1)',
    difficulty: 'High',
    hiringProcess: [
      {
        roundName: 'Round 1: Online Assessment (OA1 + OA2)',
        duration: '90 mins',
        description: '2 Coding problems + Amazon Work Style Assessment (simulating on-the-job priority decisions).',
      },
      {
        roundName: 'Round 2: Technical Interview 1 (DSA)',
        duration: '60 mins',
        description: 'Problem solving on Amazon LiveCode with 20 mins of Leadership Principles (Customer Obsession, Ownership).',
      },
      {
        roundName: 'Round 3: Technical Interview 2 (DSA & LLD)',
        duration: '60 mins',
        description: 'Algorithmic question + object oriented design, with 2 LP questions evaluated using STAR method.',
      },
      {
        roundName: 'Round 4: The Bar Raiser Round',
        duration: '60 mins',
        description: 'Rigorous cross-organizational interview testing system scalability, edge cases, and high-impact past experiences.',
      },
    ],
    examPattern: {
      duration: '90 Minutes',
      platform: 'HackerRank',
      negativeMarking: 'None',
      sections: [
        { sectionName: 'Coding Challenge', questions: 2, duration: '70 mins' },
        { sectionName: 'Work Style Assessment', questions: 30, duration: '20 mins' },
      ],
    },
    frequentCodingQuestions: [
      { title: 'Number of Islands (BFS / DFS)', difficulty: 'Medium', category: 'Matrix / Graphs', frequency: '96%' },
      { title: 'Merge k Sorted Lists', difficulty: 'Hard', category: 'Heaps / PriorityQueue', frequency: '90%' },
      { title: 'K Closest Points to Origin', difficulty: 'Medium', category: 'Heaps', frequency: '88%' },
      { title: 'Trapping Rain Water', difficulty: 'Hard', category: 'Two Pointers', frequency: '86%' },
    ],
    interviewExperiences: [
      {
        candidateName: 'Kunal Deshpande',
        role: 'SDE-1 (Campus Placement)',
        batchYear: '2025 Batch',
        verdict: 'Selected (Offered ₹45 LPA Package)',
        summary: 'Amazon takes Leadership Principles as seriously as technical coding! For every LP question, I used the STAR technique (Situation, Task, Action, Result) with real metrics from my college capstone project.',
        tips: 'Prepare 5-6 real project stories mapped to Amazon LPs (Customer Obsession, Bias for Action, Dive Deep). Practice Priority Queues and BFS graph grids.',
      },
    ],
    syllabusWeightage: [
      { topic: 'Heaps, HashMaps & Graphs', weightage: 35 },
      { topic: 'Dynamic Programming & Two Pointers', weightage: 25 },
      { topic: 'Amazon Leadership Principles', weightage: 25 },
      { topic: 'Object-Oriented Design', weightage: 15 },
    ],
  },
  {
    id: 'tcs',
    name: 'Tata Consultancy Services (TCS)',
    logo: '🏢',
    roleTitle: 'TCS Digital & Prime Cadre',
    difficulty: 'Moderate',
    hiringProcess: [
      {
        roundName: 'Round 1: National Qualifier Test (TCS NQT)',
        duration: '165 mins',
        description: 'Cognitive (Quant, Verbal, Reasoning) + Advanced Coding (2 problems in C/C++/Java/Python).',
      },
      {
        roundName: 'Round 2: Technical Interview',
        duration: '40 mins',
        description: 'Core CS subjects (DBMS, OOP, OS), B.Tech project architecture, and live coding of basic array/string logic.',
      },
      {
        roundName: 'Round 3: Managerial & HR Round',
        duration: '20 mins',
        description: 'Willingness to relocate, domain interest, adaptability, and situational leadership.',
      },
    ],
    examPattern: {
      duration: '165 Minutes',
      platform: 'TCS iON Digital Assessment',
      negativeMarking: 'No negative marking',
      sections: [
        { sectionName: 'Numerical & Reasoning Ability', questions: 40, duration: '65 mins' },
        { sectionName: 'Verbal Ability', questions: 25, duration: '25 mins' },
        { sectionName: 'Advanced Coding Practice', questions: 2, duration: '75 mins' },
      ],
    },
    frequentCodingQuestions: [
      { title: 'Array Rotation by K Steps', difficulty: 'Easy', category: 'Arrays', frequency: '92%' },
      { title: 'Find Nth Largest Element without Sorting', difficulty: 'Medium', category: 'Arrays', frequency: '85%' },
      { title: 'Palindrome String Partitioning', difficulty: 'Medium', category: 'Strings', frequency: '80%' },
      { title: 'SQL Joins & Salary Rank Queries', difficulty: 'Easy', category: 'DBMS', frequency: '95%' },
    ],
    interviewExperiences: [
      {
        candidateName: 'Pooja Kulkarni',
        role: 'TCS Digital Engineer',
        batchYear: '2025 Batch',
        verdict: 'Selected (Offered ₹9 LPA Digital Role)',
        summary: 'Scoring high in the Advanced Coding section of TCS NQT automatically qualifies you for the Digital/Prime interview tier instead of the Ninja tier. They grilled me on SQL Joins and Normalization.',
        tips: 'Master basic aptitude shortcut formulas and ensure your final year project code is something you can explain down to every function.',
      },
    ],
    syllabusWeightage: [
      { topic: 'Quantitative Aptitude & Speed Math', weightage: 30 },
      { topic: 'Data Structures (Arrays, Strings, Linked Lists)', weightage: 30 },
      { topic: 'Database Systems (SQL & ACID)', weightage: 25 },
      { topic: 'Verbal & Reasoning Skills', weightage: 15 },
    ],
  },
  {
    id: 'infosys',
    name: 'Infosys',
    logo: '💻',
    roleTitle: 'Specialist Programmer (SP) & Digital Specialist Engineer (DSE)',
    difficulty: 'Moderate',
    hiringProcess: [
      {
        roundName: 'Round 1: InfyTQ / HackWithInfy Coding Round',
        duration: '180 mins',
        description: '3 High-level algorithmic problems (DP, Greedy, Trees). Top scorers qualify directly for Specialist Programmer.',
      },
      {
        roundName: 'Round 2: Technical Interview (Live Coding)',
        duration: '45 mins',
        description: 'Coding optimization, data structure selection, and Java/Python internals.',
      },
      {
        roundName: 'Round 3: Behavioral / HR Interview',
        duration: '20 mins',
        description: 'Communication, campus achievements, flexibility with technologies.',
      },
    ],
    examPattern: {
      duration: '180 Minutes',
      platform: 'Infosys Assessment Platform',
      negativeMarking: 'No',
      sections: [
        { sectionName: 'Hands-on Coding Assessment', questions: 3, duration: '180 mins' },
      ],
    },
    frequentCodingQuestions: [
      { title: 'Longest Palindromic Substring', difficulty: 'Medium', category: 'DP / Strings', frequency: '88%' },
      { title: 'Coin Change Problem', difficulty: 'Medium', category: 'Dynamic Programming', frequency: '90%' },
      { title: 'Level Order Traversal of Binary Tree', difficulty: 'Easy', category: 'Trees', frequency: '84%' },
      { title: 'Detect Loop in a Linked List', difficulty: 'Easy', category: 'Linked Lists', frequency: '89%' },
    ],
    interviewExperiences: [
      {
        candidateName: 'Siddharth Nair',
        role: 'Specialist Programmer (SP)',
        batchYear: '2025 Batch',
        verdict: 'Selected (Offered ₹9.5 LPA Package)',
        summary: 'HackWithInfy was purely about Dynamic Programming and Graph traversals. In the interview, they asked me to implement my HackWithInfy code live from scratch without IDE autocomplete.',
        tips: 'Practice coding in plain text editors without code completion. Focus on DP state transitions.',
      },
    ],
    syllabusWeightage: [
      { topic: 'Dynamic Programming & Greedy', weightage: 35 },
      { topic: 'Trees & Graph Traversal', weightage: 30 },
      { topic: 'OOP & Java/Python Internals', weightage: 20 },
      { topic: 'SQL & Database Schemas', weightage: 15 },
    ],
  },
  {
    id: 'wipro',
    name: 'Wipro',
    logo: '🌈',
    roleTitle: 'Wipro Turbo & Elite National Talent Hunt',
    difficulty: 'Moderate',
    hiringProcess: [
      {
        roundName: 'Round 1: Elite NTH Online Assessment',
        duration: '128 mins',
        description: 'Aptitude, Logical, Verbal + Written Communication (Essay) + Online Coding (2 problems).',
      },
      {
        roundName: 'Round 2: Technical Interview',
        duration: '35 mins',
        description: 'Programming basics in C/C++/Java, pointers, memory allocation, arrays, and final year projects.',
      },
      {
        roundName: 'Round 3: HR Interview',
        duration: '15 mins',
        description: 'Verification of academic credentials, communication clarity, service agreement agreement.',
      },
    ],
    examPattern: {
      duration: '128 Minutes',
      platform: 'AMCAT / CoCubes',
      negativeMarking: 'No',
      sections: [
        { sectionName: 'Quantitative & Logical Ability', questions: 30, duration: '45 mins' },
        { sectionName: 'Written Communication (Automated Essay)', questions: 1, duration: '20 mins' },
        { sectionName: 'Coding Assessment', questions: 2, duration: '60 mins' },
      ],
    },
    frequentCodingQuestions: [
      { title: 'Count Vowels and Consonants in String', difficulty: 'Easy', category: 'Strings', frequency: '94%' },
      { title: 'Check if Two Strings are Anagrams', difficulty: 'Easy', category: 'Strings', frequency: '91%' },
      { title: 'Matrix Spiral Order Traversal', difficulty: 'Medium', category: 'Matrix', frequency: '82%' },
      { title: 'Bubble Sort & Selection Sort implementation', difficulty: 'Easy', category: 'Sorting', frequency: '89%' },
    ],
    interviewExperiences: [
      {
        candidateName: 'Neha Ganguly',
        role: 'Wipro Turbo Candidate',
        batchYear: '2025 Batch',
        verdict: 'Selected (Offered ₹6.5 LPA Turbo Cadre)',
        summary: 'The online essay round uses an AI grader, so keeping grammar and sentence structure clean with 0 spelling mistakes is critical. The coding questions were straightforward array operations.',
        tips: 'Do not ignore the essay writing section. Practice writing 200 words on tech topics with clear paragraphs.',
      },
    ],
    syllabusWeightage: [
      { topic: 'Basic Coding (Arrays & Strings)', weightage: 35 },
      { topic: 'Logical & Analytical Reasoning', weightage: 25 },
      { topic: 'Essay & Written Communication', weightage: 20 },
      { topic: 'Core CS (OS & OOP Fundamentals)', weightage: 20 },
    ],
  },
  {
    id: 'atlassian',
    name: 'Atlassian',
    logo: '🔷',
    roleTitle: 'Software Engineer - Campus Graduate',
    difficulty: 'Very High',
    hiringProcess: [
      {
        roundName: 'Round 1: Online Coding Challenge',
        duration: '90 mins',
        description: '3 Problems on Hackerrank testing advanced data structures, graph traversals, and dynamic programming.',
      },
      {
        roundName: 'Round 2: Technical Interview (Data Structures & Algorithms)',
        duration: '60 mins',
        description: 'Deep problem-solving session focusing on code maintainability, clean design, and optimal time-space trade-offs.',
      },
      {
        roundName: 'Round 3: System Design / Code Craftsmanship',
        duration: '60 mins',
        description: 'Design a modular service or concurrency-safe in-memory cache with clean OOP patterns and testability.',
      },
      {
        roundName: 'Round 4: Values & Cultural Fit Interview',
        duration: '45 mins',
        description: 'Deep dive into Atlassian core values: Open company, no bullshit; Build with heart & balance; Be the change you seek.',
      },
    ],
    examPattern: {
      duration: '90 Minutes',
      platform: 'HackerRank',
      negativeMarking: 'No negative marking',
      sections: [
        { sectionName: 'Algorithmic Problem Solving', questions: 3, duration: '90 mins' },
      ],
    },
    frequentCodingQuestions: [
      { title: 'Snake and Ladder Game (BFS Shortest Path)', difficulty: 'Medium', category: 'Graphs / BFS', frequency: '92%' },
      { title: 'Design Rate Limiter (Token Bucket / Sliding Window)', difficulty: 'Hard', category: 'System Design / Concurrency', frequency: '95%' },
      { title: 'All Nodes Distance K in Binary Tree', difficulty: 'Medium', category: 'Trees / Graph Modeling', frequency: '88%' },
      { title: 'Find All Anagrams in a String', difficulty: 'Medium', category: 'Sliding Window', frequency: '86%' },
    ],
    interviewExperiences: [
      {
        candidateName: 'Tanvi Agarwal',
        role: 'SWE (Campus Hire)',
        batchYear: '2025 Batch',
        verdict: 'Selected (Offered ₹52 LPA Package)',
        summary: 'Atlassian places huge emphasis on code craftsmanship! Writing clean code with proper variable naming, handling null checks, and discussing concurrency made all the difference.',
        tips: 'Study rate limiters, graph shortest paths, and align your stories with Atlassian core cultural values.',
      },
    ],
    syllabusWeightage: [
      { topic: 'Graphs & BFS/DFS Traversals', weightage: 35 },
      { topic: 'Concurrency & OOP Design', weightage: 30 },
      { topic: 'Sliding Window & HashMaps', weightage: 20 },
      { topic: 'Atlassian Core Values', weightage: 15 },
    ],
  },
];

export const ROADMAP_STAGES: RoadmapStage[] = [
  {
    id: 'stage-1',
    stageNumber: 1,
    title: 'Stage 1: DSA Basics',
    description: 'Master linear data structures, memory layouts, two-pointer techniques, and Big-O asymptotic analysis.',
    isCompleted: true,
    tasks: [
      { title: 'Time & Space Complexity Big-O derivation', completed: true },
      { title: 'Arrays & Dynamic Arrays (Vector / ArrayList)', completed: true },
      { title: 'Strings manipulation & Sliding Window algorithms', completed: true },
      { title: 'Singly & Doubly Linked Lists reversal & cycle detection', completed: true },
      { title: 'Stack & Queue fundamentals (Monotonic Stack)', completed: true },
    ],
  },
  {
    id: 'stage-2',
    stageNumber: 2,
    title: 'Stage 2: Core Computer Science',
    description: 'Operating systems, DBMS, database transactions, computer networks, and OOP design principles.',
    isCompleted: false,
    tasks: [
      { title: 'Operating Systems: Threads, Processes, Virtual Memory & Deadlocks', completed: true },
      { title: 'DBMS: SQL queries, Normalization (1NF to 3NF), and ACID transactions', completed: true },
      { title: 'Computer Networks: OSI 7 Layers, TCP vs UDP, DNS lookup & HTTP 1.1/2/3', completed: false },
      { title: 'Object-Oriented Programming: Inheritance, Polymorphism, Abstraction & SOLID', completed: true },
    ],
  },
  {
    id: 'stage-3',
    stageNumber: 3,
    title: 'Stage 3: Advanced DSA',
    description: 'Trees, Binary Search Trees, Graph algorithms, Heaps, Dynamic Programming, and Tries.',
    isCompleted: false,
    tasks: [
      { title: 'Binary Trees, BST properties & LCA (Lowest Common Ancestor)', completed: true },
      { title: 'Graphs: BFS, DFS, Kahn’s Algorithm for Topological Sort & Dijkstra', completed: false },
      { title: 'Dynamic Programming: 1D DP (Fibonacci, House Robber) and 2D Grid DP', completed: false },
      { title: 'Priority Queues / Min-Heap & Max-Heap patterns', completed: true },
      { title: 'Backtracking & Combinatorial Generation (Subsets, Permutations)', completed: false },
    ],
  },
  {
    id: 'stage-4',
    stageNumber: 4,
    title: 'Stage 4: Projects & Development',
    description: 'Showcase real-world software engineering: Full-stack applications, REST APIs, caching, and CI/CD.',
    isCompleted: false,
    tasks: [
      { title: 'Build 1 flagship Full-Stack Application with Authentication & DB', completed: true },
      { title: 'Integrate Redis caching to reduce latency & optimize DB queries', completed: false },
      { title: 'Write comprehensive Unit & Integration Tests (Jest / JUnit)', completed: false },
      { title: 'Deploy on Cloud (AWS / Render / Vercel) with live demo and GitHub README', completed: true },
    ],
  },
  {
    id: 'stage-5',
    stageNumber: 5,
    title: 'Stage 5: Aptitude & Speed Reasoning',
    description: 'Clear campus screening cutoffs in quantitative aptitude, speed mathematics, and logical reasoning.',
    isCompleted: false,
    tasks: [
      { title: 'Quantitative: Percentages, Profit & Loss, Ratios, Speed & Distance', completed: true },
      { title: 'Logical Reasoning: Blood Relations, Syllogisms, Seating Arrangement', completed: false },
      { title: 'Verbal: Reading Comprehension, Sentence Correction & Paragraph Jumbles', completed: true },
      { title: 'Complete 3 timed 45-minute company mock aptitude tests', completed: false },
    ],
  },
  {
    id: 'stage-6',
    stageNumber: 6,
    title: 'Stage 6: Mock Interviews & Behavioral',
    description: 'Simulate high-pressure technical interviews, system design conversations, and behavioral rounds.',
    isCompleted: false,
    tasks: [
      { title: 'Complete 3 AI Technical Mock Interviews with instant scoring', completed: true },
      { title: 'Refine Resume with ATS bullet rewrites and quantified metrics', completed: true },
      { title: 'Prepare 5 STAR stories for behavioral leadership questions', completed: false },
      { title: 'Conduct live peer mock interview on system design', completed: false },
    ],
  },
];

export const INITIAL_SKILL_DIAGNOSTIC: SkillDiagnosticResult = {
  readinessScore: 68,
  skillsRadar: [
    { skill: 'Data Structures & Algorithms', score: 84, maxScore: 100 },
    { skill: 'Core CS (OS, DBMS, Networks)', score: 72, maxScore: 100 },
    { skill: 'System Design & Architecture', score: 58, maxScore: 100 },
    { skill: 'Aptitude & Speed Math', score: 85, maxScore: 100 },
    { skill: 'Technical Communication', score: 82, maxScore: 100 },
    { skill: 'Clean Code & Testing', score: 76, maxScore: 100 },
  ],
  skillGaps: [
    {
      skill: 'System Design & Scalability',
      severity: 'High',
      advice: 'Review distributed caching (Redis), database sharding, and message brokers (Kafka) before senior interviews.',
    },
    {
      skill: 'Computer Networks (TCP/IP & Security)',
      severity: 'Medium',
      advice: 'Review handshake protocols, HTTPS TLS certificate exchange, and DNS resolution steps.',
    },
    {
      skill: 'Dynamic Programming Patterns',
      severity: 'Low',
      advice: 'Practice 0/1 Knapsack, Coin Change, and Longest Common Subsequence state formulation.',
    },
  ],
  recommendedPath: [
    {
      step: 1,
      title: 'Complete Kahn’s Algorithm & Graph Traversal Drill',
      description: 'Practice topological sort and cycle detection to solidify graph topics.',
      actionLink: 'practice',
    },
    {
      step: 2,
      title: 'Study Database Indexing & B+ Tree Internals',
      description: 'Review how clustered vs non-clustered indexes work in MySQL and PostgreSQL.',
      actionLink: 'roadmap',
    },
    {
      step: 3,
      title: 'Conduct SDE-1 Technical Mock Interview',
      description: 'Test your ability to articulate complex algorithmic trade-offs under timed conditions.',
      actionLink: 'interview',
    },
  ],
};
