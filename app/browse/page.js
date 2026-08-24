"use client";

import { useState } from "react";
import { SERIES, GENRES } from "../../lib/data";
import SeriesCard from "../../components/SeriesCard";

function FilterGroup({ label, options, value, onChange }) {
  return (
    <div className="flex items-center gap-3 flex-wrap">
      <span className="text-xs font-semibold tracking-wide w-16 shrink-0 text-neutral-500">{label}</span>
      <div className="flex gap-2 flex-wrap">
        {options.map((o) => (
          <button
            key={o}
            onClick={() => onChange(o)}
            className={`px-3 py-1 rounded-full text-xs border ${
              value === o
                ? "bg-neutral-900 text-white border-neutral-900 dark:bg-white dark:text-neutral-900 dark:border-white"
                : "border-neutral-300 text-neutral-600 dark:border-neutral-700 dark:text-neutral-300"
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function BrowsePage() {
  const [genre, setGenre] = useState("All");
  const [type, setType] = useState("All");
  const [status, setStatus] = useState("All");

  const filtered = SERIES.filter(
    (s) =>
      (genre === "All" || s.genres.includes(genre)) &&
      (type === "All" || s.type === type) &&
      (status === "All" || s.status === status)
  );

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="font-serif text-3xl mb-1 text-neutral-900 dark:text-white">Browse</h1>
      <p className="text-sm mb-6 text-neutral-500">{filtered.length} licensed series available</p>

      <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-5 mb-8 flex flex-col gap-4">
        <FilterGroup label="GENRE" options={["All", ...GENRES]} value={genre} onChange={setGenre} />
        <FilterGroup label="TYPE" options={["All", "Manga", "Manhwa", "Manhua"]} value={type} onChange={setType} />
        <FilterGroup label="STATUS" options={["All", "Ongoing", "Completed", "Hiatus"]} value={status} onChange={setStatus} />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-5">
        {filtered.map((s) => (
          <SeriesCard key={s.id} series={s} meta={`${s.type} \u2022 ${s.status}`} />
        ))}
        {filtered.length === 0 && (
          <p className="col-span-full text-sm text-neutral-500">No series match those filters yet.</p>
        )}
      </div>
    </div>
  );
}
