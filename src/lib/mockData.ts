export const mockStudents = [
  {
    id: "1",
    name: "Alex Johnson",
    collegeRank: 1,
    globalRank: 1425,
    totalSolved: 1250,
    rating: 2150,
    avatar: "https://i.pravatar.cc/150?u=1",
    platformStats: {
      leetcode: { solved: 850, easy: 300, medium: 450, hard: 100 },
      codeforces: { rating: 1950, maxRating: 2150, solved: 400 },
    },
    department: "Computer Science",
  },
  {
    id: "2",
    name: "Sarah Smith",
    collegeRank: 2,
    globalRank: 2100,
    totalSolved: 1050,
    rating: 2050,
    avatar: "https://i.pravatar.cc/150?u=2",
    platformStats: {
      leetcode: { solved: 600, easy: 200, medium: 350, hard: 50 },
      codeforces: { rating: 1850, maxRating: 2050, solved: 450 },
    },
    department: "Information Technology",
  },
  {
    id: "3",
    name: "Michael Chen",
    collegeRank: 3,
    globalRank: 3500,
    totalSolved: 850,
    rating: 1800,
    avatar: "https://i.pravatar.cc/150?u=3",
    platformStats: {
      leetcode: { solved: 550, easy: 250, medium: 250, hard: 50 },
      codeforces: { rating: 1650, maxRating: 1800, solved: 300 },
    },
    department: "Computer Science",
  },
  {
    id: "4",
    name: "Emily Davis",
    collegeRank: 4,
    globalRank: 4200,
    totalSolved: 720,
    rating: 1750,
    avatar: "https://i.pravatar.cc/150?u=4",
    platformStats: {
      leetcode: { solved: 420, easy: 200, medium: 180, hard: 40 },
      codeforces: { rating: 1600, maxRating: 1750, solved: 300 },
    },
    department: "Electrical Engineering",
  },
  {
    id: "5",
    name: "David Wang",
    collegeRank: 5,
    globalRank: 5100,
    totalSolved: 650,
    rating: 1680,
    avatar: "https://i.pravatar.cc/150?u=5",
    platformStats: {
      leetcode: { solved: 350, easy: 150, medium: 150, hard: 50 },
      codeforces: { rating: 1550, maxRating: 1680, solved: 300 },
    },
    department: "Computer Science",
  },
];

export const performanceData = [
  { name: "Jan", leetcode: 400, codeforces: 240, hackerrank: 240 },
  { name: "Feb", leetcode: 300, codeforces: 139, hackerrank: 221 },
  { name: "Mar", leetcode: 200, codeforces: 980, hackerrank: 229 },
  { name: "Apr", leetcode: 278, codeforces: 390, hackerrank: 200 },
  { name: "May", leetcode: 189, codeforces: 480, hackerrank: 218 },
  { name: "Jun", leetcode: 239, codeforces: 380, hackerrank: 250 },
  { name: "Jul", leetcode: 349, codeforces: 430, hackerrank: 210 },
];

export const recentContests = [
  { id: 1, name: "LeetCode Weekly Contest 398", platform: "LeetCode", date: "2 Days ago", participants: 145 },
  { id: 2, name: "Codeforces Round 945 (Div. 2)", platform: "Codeforces", date: "4 Days ago", participants: 89 },
  { id: 3, name: "LeetCode Biweekly Contest 131", platform: "LeetCode", date: "1 Week ago", participants: 120 },
  { id: 4, name: "Educational Codeforces Round 165", platform: "Codeforces", date: "2 Weeks ago", participants: 95 },
  { id: 5, name: "HackerRank May CodeSprint", platform: "HackerRank", date: "3 Weeks ago", participants: 210 },
];

export const upcomingContests = [
  { id: 101, name: "LeetCode Weekly Contest 399", platform: "LeetCode", date: "Tomorrow, 08:00 AM", registered: 45 },
  { id: 102, name: "Codeforces Round 946 (Div. 2)", platform: "Codeforces", date: "In 3 Days", registered: 32 },
  { id: 103, name: "HackerRank College Challenge", platform: "HackerRank", date: "Next Week", registered: 120 },
];
