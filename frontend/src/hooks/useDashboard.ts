import { useState, useEffect } from "react";
import { authFetch } from "@/lib/auth";

export interface ResumeRecord {
  key: string;
  sections?: {
    title?: string;
    personalInfo?: { fullName?: string; jobTitle?: string };
    updatedAt?: string;
  };
  updatedAt?: string;
  createdAt?: string;
}

export interface AILogEntry {
  _id: string;
  action: string;
  provider: string;
  tokensUsed: number;
  durationMs: number;
  status: "success" | "error";
  createdAt: string;
}

export interface DashboardData {
  resumes: ResumeRecord[];
  resumeCount: number;
  recentActivity: AILogEntry[];
  loading: boolean;
  error: string | null;
}

export function useDashboard(): DashboardData {
  const [resumes, setResumes] = useState<ResumeRecord[]>([]);
  const [resumeCount, setResumeCount] = useState(0);
  const [recentActivity, setRecentActivity] = useState<AILogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [resumeRes, historyRes] = await Promise.allSettled([
          authFetch("/api/resumes"),
          authFetch("/api/ai/history?limit=4"),
        ]);

        if (cancelled) return;

        // Resumes
        if (resumeRes.status === "fulfilled" && resumeRes.value.ok) {
          const data = await resumeRes.value.json();
          const list: ResumeRecord[] = Array.isArray(data?.resumes)
            ? data.resumes
            : Array.isArray(data?.drafts)
            ? data.drafts
            : Array.isArray(data)
            ? data
            : [];
          if (!cancelled) {
            setResumes(list);
            setResumeCount(list.length);
          }
        }

        // AI history
        if (historyRes.status === "fulfilled" && historyRes.value.ok) {
          const data = await historyRes.value.json();
          const logs: AILogEntry[] = Array.isArray(data?.logs) ? data.logs : [];
          if (!cancelled) setRecentActivity(logs);
        }
      } catch (err) {
        if (!cancelled)
          setError(err instanceof Error ? err.message : "Failed to load dashboard");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, []);

  return { resumes, resumeCount, recentActivity, loading, error };
}
