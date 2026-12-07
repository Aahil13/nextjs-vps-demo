import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Next.js on a VPS",
    template: "%s · Next.js on a VPS",
  },
  description:
    "A small Next.js app self-hosted on an UpCloud VPS with systemd, Nginx and GitHub Actions.",
};

const links = [
  { href: "/about", label: "Static" },
  { href: "/dynamic", label: "Dynamic" },
  { href: "/isr", label: "ISR" },
  { href: "/image", label: "Image" },
  { href: "/env", label: "Env" },
  { href: "/uploads", label: "Uploads" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <header className="border-b border-stone-200 bg-white">
          <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-6 py-4">
            <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
              <span className="grid h-7 w-7 place-items-center rounded-md bg-stone-900 text-xs font-bold text-white">
                N
              </span>
              Next.js on a VPS
            </Link>
            <nav className="flex flex-wrap gap-1 text-sm">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-md px-3 py-1.5 text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-900"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-12">
          {children}
        </main>

        <footer className="border-t border-stone-200">
          <div className="mx-auto max-w-4xl px-6 py-6 text-sm text-stone-500">
            Self-hosted on an UpCloud VPS with Ubuntu, systemd and Nginx.
          </div>
        </footer>
      </body>
    </html>
  );
}
