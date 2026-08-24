"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { SERIES, GENRES } from "../lib/data";
import Cover from "../components/Cover";
import SeriesCard from "../components/SeriesCard";

function Row({ title, items, tag }) {
  return (
    <section className="mb-12">
      <div className="flex items-baseline justify-between mb-4">
        <h2 className="text-xl font-serif text-neutral-900 dark:text-white">{title}</h2>
        <Link href="/browse" className="text-xs text-neutral-400 dark:text-neutral-500">
          View all
        </Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-4">
        {items.map((s) => (
          <SeriesCard key={s.id} series={s} tag={tag} />
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  const [genreFilter, setGenreFilter] = useState("All Works");
  const featured = SERIES[0];

  const filtered = useMemo(
    () => (genreFilter === "All Works" ? SERIES : SERIES.filter((s) => s.genres.includes(genreFilter))),
    [genreFilter]
  );

  return (
    <div>
      <div className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 pt-14 pb-16 relative">
          <div className="absolute right-0 top-0 w-full sm:w-[55%] h-full opacity-90 -z-0">
            <Cover series={featured} className="h-full rounded-none sm:rounded-l-2xl" badge={false} />
          </div>
          <div className="absolute inset-0 sm:bg-gradient-to-r from-white via-white/85 dark:from-neutral-950 dark:via-neutral-950/80 to-transparent" />
          <div className="relative max-w-md">
            <div className="flex gap-2 mb-4">
              <span className="text-[11px] font-semibold px-2 py-1 rounded bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
                TRENDING #1
              </span>
              <span className="text-[11px] font-semibold px-2 py-1 rounded border border-neutral-300 text-neutral-600 dark:border-neutral-700 dark:text-neutral-300">
                {featured.genres[0].toUpperCase()}
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl leading-[1.05] mb-4 text-neutral-900 dark:text-white">
              {featured.title}
            </h1>
            <p className="text-sm leading-relaxed mb-6 text-neutral-600 dark:text-neutral-400">{featured.synopsis}</p>
            <div className="flex gap-3">
              <Link
                href={`/series/${featured.id}/${featured.chapters[0].number}`}
                className="px-5 py-2.5 rounded-full text-sm font-medium bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
              >
                Read Now
              </Link>
              <Link
                href={`/series/${featured.id}`}
                className="px-5 py-2.5 rounded-full text-sm font-medium border border-neutral-300 text-neutral-700 dark:border-neutral-700 dark:text-neutral-200"
              >
                Add to Library
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="flex gap-2 flex-wrap mb-12">
          {["All Works", ...GENRES].map((g) => (
            <button
              key={g}
              onClick={() => setGenreFilter(g)}
              className={`px-3.5 py-1.5 rounded-full text-sm border transition-colors ${
                genreFilter === g
                  ? "bg-neutral-900 text-white border-neutral-900 dark:bg-white dark:text-neutral-900 dark:border-white"
                  : "border-neutral-300 text-neutral-600 hover:border-neutral-500 dark:border-neutral-700 dark:text-neutral-300 dark:hover:border-neutral-500"
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        <Row title="Latest Updates" items={filtered} />
        <Row title="Popular This Week" items={[...filtered].reverse()} tag="HOT" />
        <Row title="New Series" items={filtered.filter((s) => s.badge === "NEW")} />
      </div>
    </div>
  );
}
