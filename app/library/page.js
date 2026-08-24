"use client";

import Link from "next/link";
import { byId } from "../../lib/data";
import Cover from "../../components/Cover";
import SeriesCard from "../../components/SeriesCard";
import { useLibrary } from "../../components/LibraryProvider";

export default function LibraryPage() {
  const { bookmarks, progress } = useLibrary();
  const bookmarkedSeries = bookmarks.map(byId).filter(Boolean);
  const continueReading = Object.entries(progress)
    .map(([id, pct]) => ({ series: byId(id), pct }))
    .filter((x) => x.series);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="font-serif text-3xl mb-1 text-neutral-900 dark:text-white">My Library</h1>
      <p className="text-sm mb-8 text-neutral-500">
        {bookmarkedSeries.length} bookmarks \u2022 {continueReading.length} series in progress
      </p>

      <h2 className="font-serif text-xl mb-4 text-neutral-900 dark:text-white">Continue Reading</h2>
      {continueReading.length === 0 ? (
        <p className="text-sm mb-10 text-neutral-500">Nothing in progress yet \u2014 open a chapter and it'll show up here.</p>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          {continueReading.map(({ series, pct }) => (
            <Link
              key={series.id}
              href={`/series/${series.id}`}
              className="flex items-center gap-4 p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 text-left"
            >
              <Cover series={series} className="w-14 h-20 shrink-0" badge={false} />
              <div className="flex-1">
                <div className="text-sm font-medium text-neutral-900 dark:text-neutral-100">{series.title}</div>
                <div className="text-xs mb-2 text-neutral-500">
                  Chapter {series.chapters[0].number} \u2022 {pct}% read
                </div>
                <div className="h-1 rounded-full bg-neutral-200 dark:bg-neutral-800">
                  <div className="h-1 rounded-full bg-purple-500" style={{ width: `${pct}%` }} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      <h2 className="font-serif text-xl mb-4 text-neutral-900 dark:text-white">Bookmarked Series</h2>
      {bookmarkedSeries.length === 0 ? (
        <p className="text-sm text-neutral-500">No bookmarks yet \u2014 tap "Add to Library" on any series page.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-5">
          {bookmarkedSeries.map((s) => (
            <SeriesCard key={s.id} series={s} />
          ))}
        </div>
      )}
    </div>
  );
}
