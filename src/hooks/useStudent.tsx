"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { apiFetch } from "@/lib/api";

export type ProblemStatus = "Solved" | "Attempted" | "Todo";

export interface Problem {
  id: string;
  title: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  platform: string;
  status?: ProblemStatus;
  acceptance?: string;
  points: number;
  link: string;
}

export interface TimelineEvent {
  id: string;
  title: string;
  date: string;
  iconName: string;
  color: string;
}

export interface Peer {
  id: string;
  name: string;
  score: number;
  rating: number;
  rank: number;
  college: string;
  isCurrent?: boolean;
}

interface StudentProfile {
  id: string;
  name: string;
  email: string;
  college: string;
  bio: string | null;
  avatarUrl: string | null;
  score: number;
  solvedCount: number;
  rating: number;
  rank?: number;
  solvedProblems: any[];
  timelineEvents: TimelineEvent[];
}

interface StudentState {
  profile: StudentProfile | null;
  problems: Problem[];
  timeline: TimelineEvent[];
  leaderboard: Peer[];
  loading: boolean;
  solveProblem: (problemId: string) => Promise<void>;
  updateProfile: (updates: Partial<StudentProfile>) => Promise<void>;
}

const StudentContext = createContext<StudentState | undefined>(undefined);

export function StudentProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [problems, setProblems] = useState<Problem[]>([]);
  const [timeline, setTimeline] = useState<TimelineEvent[]>([]);
  const [leaderboard, setLeaderboard] = useState<Peer[]>([]);
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchStudentData = async () => {
    if (!user || user.role !== "STUDENT") {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      
      // 1. Fetch Profile
      const profileData = await apiFetch(`/students/${user.id}`);
      setProfile(profileData);
      setTimeline(profileData.timelineEvents || []);

      // 2. Fetch Leaderboard
      const leaderboardData = await apiFetch("/leaderboard");
      const mappedLeaderboard = leaderboardData.map((peer: any) => ({
        ...peer,
        isCurrent: peer.id === user.id
      }));
      setLeaderboard(mappedLeaderboard);

      // 3. Fetch Problems
      const problemsData = await apiFetch("/problems");
      
      // Map solved status
      const solvedIds = profileData.solvedProblems?.map((sp: any) => sp.problemId) || [];
      const mappedProblems = problemsData.map((p: any) => ({
        ...p,
        status: solvedIds.includes(p.id) ? "Solved" : "Todo"
      }));
      setProblems(mappedProblems);

    } catch (error) {
      console.error("Failed to fetch student data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudentData();
  }, [user]);

  const updateProfile = async (updates: Partial<StudentProfile>) => {
    if (!profile) return;
    try {
      const response = await apiFetch(`/students/${profile.id}`, {
        method: "PUT",
        body: JSON.stringify(updates),
      });
      setProfile({ ...profile, ...response });
    } catch (error) {
      console.error("Failed to update profile", error);
    }
  };

  const solveProblem = async (problemId: string) => {
    if (!profile) return;
    try {
      const response = await apiFetch("/problems/solve", {
        method: "POST",
        body: JSON.stringify({ userId: profile.id, problemId }),
      });
      
      if (response.success) {
        // Refetch everything to get updated score, timeline, and solved problems
        await fetchStudentData();
      }
    } catch (error) {
      console.error("Failed to solve problem", error);
    }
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
