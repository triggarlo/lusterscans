import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row justify-between gap-8">
        <div className="max-w-xs">
          <div className="font-serif text-lg mb-2">
            <span className="text-neutral-400 dark:text-neutral-500">LUSTER</span>
            <span className="font-bold text-neutral-900 dark:text-white">SCANS</span>
          </div>
          <p className="text-sm text-neutral-500">
            Providing a premium, legal reading experience for comic enthusiasts worldwide. Supporting creators
            through licensed partnerships.
          </p>
        </div>
        <div className="flex gap-16 text-sm">
          <div>
            <div className="text-xs tracking-wide font-semibold mb-2 text-neutral-500">NAVIGATE</div>
            <div className="flex flex-col gap-1.5">
              <Link href="/browse" className="text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white">
                Browse All
              </Link>
              <Link href="/browse" className="text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white">
                Popular
              </Link>
              <Link href="/library" className="text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white">
                My Library
              </Link>
            </div>
          </div>
          <div>
            <div className="text-xs tracking-wide font-semibold mb-2 text-neutral-500">SUPPORT</div>
            <div className="flex flex-col gap-1.5 text-neutral-600 dark:text-neutral-400">
              <span>DMCA Policy</span>
              <span>Contact</span>
              <span>Create Account</span>
            </div>
          </div>
        </div>
      </div>
      <div className="text-center text-xs pb-6 text-neutral-400 dark:text-neutral-600">
        © 2026 LUSTERSCANS. ALL CONTENT HOSTED WITH PERMISSION FROM RESPECTIVE RIGHTS HOLDERS.
      </div>
    </footer>
  );
}
