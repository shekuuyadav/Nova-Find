"use client";

import { type SearchResult } from "@/lib/types";
import { useState, useEffect, useCallback } from "react";

const HISTORY_KEY = "novafind_history";

export function useHistory() {
  const [history, setHistory] = useState<SearchResult[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const storedHistory = sessionStorage.getItem(HISTORY_KEY);
        if (storedHistory) {
          setHistory(JSON.parse(storedHistory));
        }
      } catch (error) {
        console.error("Failed to load history from session storage", error);
      }
      setIsLoaded(true);
    }
  }, []);

  const addHistoryItem = useCallback((item: SearchResult) => {
    setHistory((prevHistory) => {
      const newHistory = [item, ...prevHistory.filter(h => h.id !== item.id)].slice(0, 20); // Limit history size
      try {
        if (typeof window !== 'undefined') {
            sessionStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
        }
      } catch (error) {
        console.error("Failed to save history to session storage", error);
      }
      return newHistory;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    try {
        if (typeof window !== 'undefined') {
            sessionStorage.removeItem(HISTORY_KEY);
        }
    } catch (error)      {
      console.error("Failed to clear history from session storage", error);
    }
  }, []);

  return { history, addHistoryItem, clearHistory, isLoaded };
}
