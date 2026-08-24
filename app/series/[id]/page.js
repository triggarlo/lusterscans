"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { Play, Bookmark, BookmarkCheck } from "lucide-react";
import { byId } from "../../../lib/data";
import Cover from "../../../components/Cover";
import { useLibrary } from "../../../components/LibraryProvider";

export default function SeriesPage({ params }) {
  const series = byId(params.id);
  const { bookmarks, toggleBookmark } = useLibrary();

  if (!series) return notFound();
  const isBookmarked = bookmarks.includes(series.id);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex flex-col sm:flex-row gap-8">
        <div className="w-full sm:w-56 shrink-0">
          <Cover series={series} className="aspect-[5/7] shadow-md" />
          <Link
            href={`/series/${series.id}/${series.chapters[0].number}`}
            className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-medium bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
          >
            <Play size={14} /> Read latest
          </Link>
          <button
            onClick={() => toggleBookmark(series.id)}
            className="mt-2 w-full flex items-center justify-center gap-2 py-2.5 rounded-full text-sm border border-neutral-300 text-neutral-700 dark:border-neutral-700 dark:text-neutral-200"
          >
            {isBookmarked ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
            {isBookmarked ? "In Library" : "Add to Library"}
          </button>
        </div>

        <div className="flex-1">
          <div className="flex gap-2 mb-3 text-xs">
            <span className="font-semibold tracking-wide text-purple-700 dark:text-purple-400">
              {series.status.toUpperCase()}
            </span>
            <span className="text-neutral-300 dark:text-neutral-600">\u2022</span>
            <span className="font-semibold tracking-wide px-2 py-0.5 rounded bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
              {series.type.toUpperCase()}
            </span>
          </div>
          <h1 className="font-serif text-4xl mb-2 text-neutral-900 dark:text-white">{series.title}</h1>
          <p className="text-sm mb-3 text-neutral-500">{series.author}</p>
          <div className="flex gap-2 mb-5">
            {series.genres.map((g) => (
              <span
                key={g}
                className="text-xs px-2.5 py-1 rounded-full border border-neutral-300 text-neutral-600 dark:border-neutral-700 dark:text-neutral-300"
              >
                {g}
              </span>
            ))}
          </div>
          <p className="text-sm leading-relaxed max-w-2xl mb-8 text-neutral-600 dark:text-neutral-400">
            {series.synopsis}
          </p>

          <h2 className="font-serif text-2xl mb-4 text-neutral-900 dark:text-white">
            Chapters <span className="text-neutral-400 dark:text-neutral-500">({series.chapters.length})</span>
          </h2>
          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 divide-y divide-neutral-200 dark:divide-neutral-800">
            {series.chapters.map((c) => (
              <Link
                key={c.number}
                href={`/series/${series.id}/${c.number}`}
                className="w-full flex items-center justify-between px-4 py-3 text-left transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-900"
              >
                <div className="flex items-center gap-4">
                  <span className="text-sm w-6 text-neutral-400 dark:text-neutral-500">{c.number}</span>
                  <span className="text-sm font-medium text-neutral-800 dark:text-neutral-200">{c.title}</span>
                </div>
                <span className="text-xs text-neutral-400 dark:text-neutral-500">{c.date}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
