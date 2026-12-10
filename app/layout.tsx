import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "FlatFinder",
  description: "Find a flat to rent in Bengaluru.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="topbar">
          <span className="brand">FlatFinder</span>
          <nav className="links">
            <Link href="/">Flats</Link>
            <Link href="/availability">Availability</Link>
            <Link href="/areas">Areas</Link>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
