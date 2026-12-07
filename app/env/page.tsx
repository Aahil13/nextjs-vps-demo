import { Suspense } from "react";
import { io } from "next/cache";
import { BrowserValue } from "./BrowserValue";
import { PageHeader, Panel, PanelSkeleton, Code } from "../components/ui";

export default function EnvPage() {
  return (
    <div>
      <PageHeader badge="Config · build time vs runtime" title="Environment variables">
        <Code>NEXT_PUBLIC_</Code> values are written into the browser code when the
        app is built. Other variables stay on the server and are read while it runs.
      </PageHeader>
      <div className="grid gap-4">
        <Panel label="Public value, rendered on the server">
          {process.env.NEXT_PUBLIC_SITE_NAME ?? "not set"}
        </Panel>
        <BrowserValue />
        <Suspense fallback={<PanelSkeleton label="Server-only secret" />}>
          <ServerValue />
        </Suspense>
      </div>
    </div>
  );
}

async function ServerValue() {
  await io();
  return (
    <Panel label="Server-only secret">{process.env.SECRET_MESSAGE ?? "not set"}</Panel>
  );
}
