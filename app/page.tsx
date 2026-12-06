import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: "2rem" }}>
      <h1>Next.js on a VPS (v3, from CI)</h1>
      <ul>
        <li><Link href="/about">Static page</Link></li>
        <li><Link href="/dynamic">Dynamic page</Link></li>
        <li><Link href="/isr">ISR page</Link></li>
        <li><Link href="/image">Image page</Link></li>
        <li><Link href="/uploads">Uploads</Link></li>
      </ul>
    </main>
  );
}