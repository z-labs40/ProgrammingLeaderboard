"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Trophy, Code2, Star, Target, User } from "lucide-react";

export type ProblemStatus = "Solved" | "Attempted" | "Todo";

export interface Problem {
  id: number;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  category: string;
  status: ProblemStatus;
  acceptance: string;
  points: number;
}

export interface TimelineEvent {
  id: string;
  title: string;
  date: string;
  iconName: "Trophy" | "Code2" | "Star" | "Target" | "User";
  color: string;
}

export interface Peer {
  id: string;
  name: string;
  score: number;
  solved: number;
  college: string;
  isCurrent?: boolean;
}

interface StudentState {
  profile: {
    name: string;
    college: string;
    bio: string;
    avatarUrl: string;
    score: number;
    solvedCount: number;
    rating: number;
  };
  problems: Problem[];
  timeline: TimelineEvent[];
  leaderboard: Peer[];
  loading: boolean;
  solveProblem: (problemId: number) => void;
  updateProfile: (updates: Partial<StudentState["profile"]>) => void;
}

const initialProblems: Problem[] = [
  { id: 1, title: "Two Sum", difficulty: "Easy", category: "Arrays", status: "Solved", acceptance: "49.2%", points: 10 },
  { id: 2, title: "Add Two Numbers", difficulty: "Medium", category: "Linked Lists", status: "Solved", acceptance: "40.1%", points: 20 },
  { id: 3, title: "Longest Substring Without Repeating Characters", difficulty: "Medium", category: "Strings", status: "Attempted", acceptance: "33.8%", points: 20 },
  { id: 4, title: "Median of Two Sorted Arrays", difficulty: "Hard", category: "Binary Search", status: "Todo", acceptance: "36.4%", points: 30 },
  { id: 5, title: "Longest Palindromic Substring", difficulty: "Medium", category: "Dynamic Programming", status: "Todo", acceptance: "32.5%", points: 20 },
  { id: 10, title: "Regular Expression Matching", difficulty: "Hard", category: "Dynamic Programming", status: "Todo", acceptance: "28.1%", points: 30 },
];

const initialTimeline: TimelineEvent[] = [
  { id: "t1", title: "Achieved new highest rating: 1850", date: "2 days ago", iconName: "Trophy", color: "text-yellow-500" },
  { id: "t2", title: "Solved 10 Hard problems in a row", date: "1 week ago", iconName: "Code2", color: "text-indigo-500" },
  { id: "t3", title: "Participated in Weekly Contest 384", date: "2 weeks ago", iconName: "User", color: "text-purple-500" },
];

const initialLeaderboard: Peer[] = [
  { id: "p1", name: "David Kim", score: 1860, solved: 210, college: "Your College" },
  { id: "p2", name: "Emma Wilson", score: 1855, solved: 208, college: "Your College" },
  { id: "p3", name: "Student (You)", score: 1850, solved: 205, college: "Your College", isCurrent: true },
  { id: "p4", name: "Frank Miller", score: 1840, solved: 201, college: "Your College" },
  { id: "p5", name: "Grace Lee", score: 1820, solved: 198, college: "Your College" },
];

const StudentContext = createContext<StudentState | undefined>(undefined);

export function StudentProvider({ children }: { children: ReactNode }) {
  const [problems, setProblems] = useState<Problem[]>(initialProblems);
  const [timeline, setTimeline] = useState<TimelineEvent[]>(initialTimeline);
  const [leaderboard, setLeaderboard] = useState<Peer[]>(initialLeaderboard);
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState({
    name: "Alex Developer",
    college: "University of Technology",
    bio: "Passionate competitive programmer focusing on graph theory and dynamic programming. Currently preparing for the ICPC regional contest. I love building scalable backend systems in my free time.",
    avatarUrl: "https://i.pravatar.cc/150?u=student",
    score: 1850,
    solvedCount: 205,
    rating: 1850,
  });

  useEffect(() => {
    // Only run on client side
    if (typeof window !== "undefined") {
      const savedProfile = localStorage.getItem("studentProfile");
      if (savedProfile) {
        try {
          setProfile(JSON.parse(savedProfile));
        } catch (e) {
          console.error("Failed to parse saved profile", e);
        }
      }
    }
  }, []);

  const updateProfile = (updates: Partial<typeof profile>) => {
    setProfile(prev => {
      const newProfile = { ...prev, ...updates };
      if (typeof window !== "undefined") {
        localStorage.setItem("studentProfile", JSON.stringify(newProfile));
      }
      return newProfile;
    });
  };

  const solveProblem = (problemId: number) => {
    setProblems((prev) => {
      const problemIndex = prev.findIndex((p) => p.id === problemId);
      if (problemIndex === -1 || prev[problemIndex].status === "Solved") return prev;

      const newProblems = [...prev];
      const problem = newProblems[problemIndex];
      problem.status = "Solved";

      // Update profile
      setProfile((currentProfile) => {
        const newScore = currentProfile.score + problem.points;
        const newSolvedCount = currentProfile.solvedCount + 1;

        // Update leaderboard
        setLeaderboard((prevLb) => {
          const newLb = prevLb.map(p => {
            if (p.isCurrent) {
              return { ...p, score: newScore, solved: newSolvedCount };
            }
            return p;
          });
          // Sort descending by score
          newLb.sort((a, b) => b.score - a.score);
          return newLb;
        });

        return {
          ...currentProfile,
          score: newScore,
          solvedCount: newSolvedCount,
        };
      });

      // Update timeline
      setTimeline((prevTimeline) => [
        {
          id: Date.now().toString(),
          title: `Solved ${problem.title}`,
          date: "Just now",
          iconName: "Target",
          color: "text-green-500",
        },
        ...prevTimeline,
      ]);

      return newProblems;
    });
  };

  return (
    <StudentContext.Provider value={{ profile, problems, timeline, leaderboard, loading, solveProblem, updateProfile }}>
      {children}
    </StudentContext.Provider>
  );
}

export function useStudent() {
  const context = useContext(StudentContext);
  if (context === undefined) {
    throw new Error("useStudent must be used within a StudentProvider");
  }
  return context;
}
