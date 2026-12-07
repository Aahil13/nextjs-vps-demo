import { Suspense } from "react";
import { headers } from "next/headers";
import { io } from "next/cache";
import { PageHeader, Panel, PanelSkeleton } from "../components/ui";

export default function Dynamic() {
  return (
    <div>
      <PageHeader badge="Dynamic · partial prerender" title="Dynamic page">
        The heading is prerendered and served instantly. The details below are
        rendered for each request and streamed in once they are ready.
      </PageHeader>
      <Suspense
        fallback={
          <div className="grid gap-4">
            <PanelSkeleton label="Rendered at" />
            <PanelSkeleton label="Your browser" />
          </div>
        }
      >
        <RequestDetails />
      </Suspense>
    </div>
  );
}

async function RequestDetails() {
  const h = await headers();
  await io();
  return (
    <div className="grid gap-4">
      <Panel label="Rendered at">{new Date().toISOString()}</Panel>
      <Panel label="Your browser">{h.get("user-agent")}</Panel>
    </div>
  );
}
