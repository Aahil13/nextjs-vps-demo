import { cacheLife } from "next/cache";

export default async function Isr() {
  "use cache";
  cacheLife("minutes");

  return (
    <main style={{ padding: "2rem" }}>
      <h1>ISR page</h1>
      <p>Generated at {new Date().toISOString()}</p>
    </main>
  );
}