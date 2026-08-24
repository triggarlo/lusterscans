import "./globals.css";
import { ThemeProvider } from "../components/ThemeProvider";
import { LibraryProvider } from "../components/LibraryProvider";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "LusterScans \u2014 Manga, Manhwa & Manhua",
  description: "A licensed reading platform for manga, manhwa, and manhua.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 font-sans">
        <ThemeProvider>
          <LibraryProvider>
            <Header />
            {children}
            <Footer />
          </LibraryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
