"use client";

import { useEffect } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { byId } from "../../../../lib/data";
import Cover from "../../../../components/Cover";
import { useLibrary } from "../../../../components/LibraryProvider";

export default function ReaderPage({ params }) {
  const series = byId(params.id);
  const chapterNumber = Number(params.chapter);
  const { setProgress } = useLibrary();

  if (!series) return notFound();

  const idx = series.chapters.findIndex((c) => c.number === chapterNumber);
  if (idx === -1) return notFound();

  const current = series.chapters[idx];
  const next = series.chapters[idx - 1]; // list is newest-first
  const prev = series.chapters[idx + 1];
  const pageCount = 6;

  useEffect(() => {
    const pct = Math.round(((series.chapters.length - idx) / series.chapters.length) * 100);
    setProgress(series.id, pct);
  }, [series.id, idx, series.chapters.length, setProgress]);

  return (
    <div className="bg-neutral-100 dark:bg-neutral-950 -mt-px">
      <div className="sticky top-14 z-20 border-b border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-neutral-950/95 backdrop-blur">
        <div className="max-w-3xl mx-auto px-6 py-2.5 flex items-center justify-between">
          <Link href={`/series/${series.id}`} className="text-sm flex items-center gap-1 text-neutral-700 dark:text-neutral-300">
            <X size={15} /> {series.title} \u2013 Ch. {current.number}
          </Link>
          <div className="flex items-center gap-2">
            {prev ? (
              <Link href={`/series/${series.id}/${prev.number}`} className="p-1.5 rounded text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800">
                <ChevronLeft size={16} />
              </Link>
            ) : (
              <span className="p-1.5 rounded text-neutral-300 dark:text-neutral-700">
                <ChevronLeft size={16} />
              </span>
            )}
            <span className="text-xs text-neutral-500 dark:text-neutral-400">Chapter {current.number}</span>
            {next ? (
              <Link href={`/series/${series.id}/${next.number}`} className="p-1.5 rounded text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800">
                <ChevronRight size={16} />
              </Link>
            ) : (
              <span className="p-1.5 rounded text-neutral-300 dark:text-neutral-700">
                <ChevronRight size={16} />
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto py-6 flex flex-col items-center gap-1">
        {Array.from({ length: pageCount }).map((_, i) => (
          <Cover key={i} series={series} className="w-full aspect-[3/4]" badge={false} />
        ))}

        <div className="w-full flex items-center justify-between pt-8 pb-16">
          {prev ? (
            <Link
              href={`/series/${series.id}/${prev.number}`}
              className="px-4 py-2 rounded-full text-sm border border-neutral-300 text-neutral-700 dark:border-neutral-700 dark:text-neutral-200"
            >
              Previous chapter
            </Link>
          ) : (
            <span className="px-4 py-2 rounded-full text-sm border border-neutral-100 dark:border-neutral-900 text-neutral-300 dark:text-neutral-700">
              Previous chapter
            </span>
          )}
          {next ? (
            <Link
              href={`/series/${series.id}/${next.number}`}
              className="px-4 py-2 rounded-full text-sm font-medium bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
            >
              Next chapter
            </Link>
          ) : (
            <span className="px-4 py-2 rounded-full text-sm font-medium bg-neutral-200 text-neutral-400 dark:bg-neutral-800 dark:text-neutral-600">
              Next chapter
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
