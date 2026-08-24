# LusterScans

A Next.js (App Router) prototype for a licensed manga/manhwa/manhua reading platform, built from the LusterScans design reference.

## Stack
- Next.js 14 (App Router)
- Tailwind CSS (dark mode via class, toggle in header)
- lucide-react icons
- Client-side persistence via `localStorage` for bookmarks + reading progress (no backend yet)

## Pages
- `/` \u2014 Home: hero banner, genre filter chips, Latest Updates / Popular This Week / New Series rows
- `/browse` \u2014 Genre / type / status filtered grid of all series
- `/series/[id]` \u2014 Series detail page with synopsis, tags, and full chapter list
- `/series/[id]/[chapter]` \u2014 Reader: vertical scroll chapter view with prev/next chapter navigation
- `/library` \u2014 Continue Reading (progress bars) + Bookmarked Series

## Data
All series/chapter data is sample/placeholder content in `lib/data.js`. Cover art is generated SVG gradients (see `components/Cover.js`) standing in for real licensed cover images \u2014 swap in real artwork per series once available.

## Running locally
```bash
npm install
npm run dev
```
Then open http://localhost:3000

## Building for production
```bash
npm run build
npm start
```

## Next steps toward a real product
1. **Database**: replace `lib/data.js` with a real data layer (e.g. Supabase/Postgres) \u2014 `Series`, `Chapters`, `Users`, `Bookmarks` tables.
2. **Auth**: wire up the "Sign In" button (NextAuth.js or Supabase Auth) and move bookmarks/progress from localStorage to per-user rows.
3. **Image storage**: real chapter page images should live in object storage (e.g. Cloudflare R2) with URLs referenced in the `Chapters` table, not generated SVGs.
4. **Admin/upload flow**: a protected route for uploading new series/chapters (only for creators/admins with verified licensing).
5. **Licensing records**: keep documentation of rights/permissions per series outside the app (e.g. a spreadsheet or a private `Licenses` table) \u2014 referenced in the footer's DMCA/contact page.
