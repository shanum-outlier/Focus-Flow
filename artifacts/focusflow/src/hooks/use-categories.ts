import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "focusflow_categories";
const DEFAULT_CATEGORIES = ["Math", "Science", "History", "Language", "General"];

export function useCategories() {
  const [categories, setCategories] = useState<string[]>(DEFAULT_CATEGORIES);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: string[] = JSON.parse(stored);
        const merged = [...DEFAULT_CATEGORIES, ...parsed.filter(c => !DEFAULT_CATEGORIES.includes(c))];
        setCategories(merged);
      }
    } catch {
      // ignore
    }
  }, []);

  const addCategory = useCallback((name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return false;
    setCategories(prev => {
      if (prev.some(c => c.toLowerCase() === trimmed.toLowerCase())) return prev;
      const next = [...prev, trimmed];
      const custom = next.filter(c => !DEFAULT_CATEGORIES.includes(c));
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(custom));
      } catch {
        // ignore
      }
      return next;
    });
    return true;
  }, []);

  const removeCategory = useCallback((name: string) => {
    if (DEFAULT_CATEGORIES.includes(name)) return;
    setCategories(prev => {
      const next = prev.filter(c => c !== name);
      const custom = next.filter(c => !DEFAULT_CATEGORIES.includes(c));
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(custom));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  return { categories, addCategory, removeCategory };
}
