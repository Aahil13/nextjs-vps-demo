import { Suspense } from "react";
import { headers } from "next/headers";
import { io } from "next/cache";

export default function Dynamic() {
  return (
    <main style={{ padding: "2rem" }}>
      <h1>Dynamic page</h1>
      <Suspense fallback={<p>Loading request details...</p>}>
        <RequestDetails />
      </Suspense>
    </main>
  );
}

async function RequestDetails() {
  const h = await headers();
  await io();
  return (
    <>
      <p>Rendered at {new Date().toISOString()}</p>
      <p>Your browser: {h.get("user-agent")}</p>
    </>
  );
}