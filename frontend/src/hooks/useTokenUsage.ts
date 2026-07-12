import { useState, useEffect } from "react";
import { getTokenUsageAI, type TokenStats } from "@/lib/ai";

export function useTokenUsage(autoRefreshMs = 0) {
  const [stats, setStats] = useState<TokenStats | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    try {
      const data = await getTokenUsageAI();
      setStats(data);
    } catch {
      // non-fatal — dashboard still renders without live data
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let mounted = true;

    const run = async () => {
      try {
        const data = await getTokenUsageAI();
        if (mounted) setStats(data);
      } catch {
        // ignore
      } finally {
        if (mounted) setLoading(false);
      }
    };

    run();

    if (!autoRefreshMs) return;
    const interval = setInterval(run, autoRefreshMs);
    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, [autoRefreshMs]);

  return { stats, loading, refresh };
}
