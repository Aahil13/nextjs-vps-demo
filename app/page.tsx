import Link from "next/link";

const demos = [
  {
    href: "/about",
    badge: "Static",
    title: "Static page",
    text: "Built once during the build. Every visitor gets the same HTML.",
  },
  {
    href: "/dynamic",
    badge: "Dynamic",
    title: "Dynamic page",
    text: "Rendered on every request and streamed in after a prerendered shell.",
  },
  {
    href: "/isr",
    badge: "ISR",
    title: "ISR page",
    text: "Cached like a static page, then rebuilt in the background about once a minute.",
  },
  {
    href: "/image",
    badge: "Image",
    title: "Optimized image",
    text: "Resized and converted to WebP or AVIF on the server, then cached on disk.",
  },
  {
    href: "/env",
    badge: "Config",
    title: "Environment variables",
    text: "Public values baked in at build time, next to secrets read at runtime.",
  },
  {
    href: "/uploads",
    badge: "Storage",
    title: "Uploads",
    text: "Files stored in UpCloud Object Storage and shown through signed links.",
  },
];

export default function Home() {
  return (
    <div>
      <section className="mb-12">
        <h1 className="text-4xl font-semibold tracking-tight">Next.js on a VPS</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-600">
          A small Next.js app running on a single UpCloud server. Each page below
          shows one way Next.js serves content, and what that means when you run
          the server yourself.
        </p>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        {demos.map((demo) => (
          <Link
            key={demo.href}
            href={demo.href}
            className="group rounded-xl border border-stone-200 bg-white p-6 shadow-sm transition hover:border-stone-300 hover:shadow-md"
          >
            <span className="text-xs font-medium uppercase tracking-wide text-teal-700">
              {demo.badge}
            </span>
            <h2 className="mt-2 text-lg font-semibold group-hover:text-teal-800">
              {demo.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">{demo.text}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
