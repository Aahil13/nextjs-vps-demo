import { cacheLife } from "next/cache";

export default async function About() {
  "use cache";
  cacheLife("max");

  return (
    <main style={{ padding: "2rem" }}>
      <h1>Static page</h1>
      <p>Built at {new Date().toISOString()}</p>
    </main>
  );
}