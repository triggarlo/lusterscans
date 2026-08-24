import Link from "next/link";
import Cover from "./Cover";

export default function SeriesCard({ series, tag, meta }) {
  return (
    <Link href={`/series/${series.id}`} className="text-left group block">
      <div className="relative">
        <Cover series={series} className="aspect-[5/7] shadow-sm group-hover:shadow-lg transition-shadow" />
        {tag && (
          <span className="absolute top-2 left-2 bg-black/60 text-white text-[10px] tracking-wide font-semibold px-1.5 py-0.5 rounded">
            {tag}
          </span>
        )}
      </div>
      <div className="mt-2">
        <div className="text-sm font-medium leading-snug line-clamp-1 text-neutral-900 dark:text-neutral-100">
          {series.title}
        </div>
        <div className="text-xs mt-0.5 text-neutral-500">
          {meta || `Chapter ${series.chapters[0].number} \u2022 ${series.chapters[0].date}`}
        </div>
      </div>
    </Link>
  );
}
