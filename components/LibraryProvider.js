"use client";

import { createContext, useContext, useEffect, useState } from "react";

const LibraryContext = createContext({
  bookmarks: [],
  progress: {},
  toggleBookmark: () => {},
  setProgress: () => {},
});

const DEFAULT_BOOKMARKS = ["marionette", "nano", "dragon", "neon"];
const DEFAULT_PROGRESS = { marionette: 64, shadow: 12, apex: 88, afterschool: 100 };

export function LibraryProvider({ children }) {
  const [bookmarks, setBookmarks] = useState(DEFAULT_BOOKMARKS);
  const [progress, setProgressState] = useState(DEFAULT_PROGRESS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const b = window.localStorage.getItem("lusterscans-bookmarks");
      const p = window.localStorage.getItem("lusterscans-progress");
      if (b) setBookmarks(JSON.parse(b));
      if (p) setProgressState(JSON.parse(p));
    } catch (e) {
      // ignore malformed storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem("lusterscans-bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks, hydrated]);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem("lusterscans-progress", JSON.stringify(progress));
  }, [progress, hydrated]);

  const toggleBookmark = (id) =>
    setBookmarks((b) => (b.includes(id) ? b.filter((x) => x !== id) : [...b, id]));

  const setProgress = (id, pct) =>
    setProgressState((p) => ({ ...p, [id]: pct }));

  return (
    <LibraryContext.Provider value={{ bookmarks, progress, toggleBookmark, setProgress }}>
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  return useContext(LibraryContext);
}
