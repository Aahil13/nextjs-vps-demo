import { BrowserValue } from "./BrowserValue";
import { Suspense } from "react";
import { io } from "next/cache";

export default function EnvPage() {
  return (
    <main style={{ padding: "2rem" }}>
      <h1>Environment variables</h1>
      <p>Public: {process.env.NEXT_PUBLIC_SITE_NAME ?? "not set"}</p>
      <BrowserValue />
      <Suspense fallback={<p>Loading...</p>}>
        <ServerValue />
      </Suspense>
    </main>
  );
}

async function ServerValue() {
  await io();
  return <p>Server-only: {process.env.SECRET_MESSAGE ?? "not set"}</p>;
}