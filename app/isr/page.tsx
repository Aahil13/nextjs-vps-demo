import { cacheLife } from "next/cache";
import { PageHeader, Panel } from "../components/ui";

export default async function Isr() {
  "use cache";
  cacheLife("minutes");

  return (
    <div>
      <PageHeader badge="ISR · revalidates every minute" title="ISR page">
        Served from the cache like a static page, but marked stale after a minute.
        The next visitor still gets the cached copy while Next.js rebuilds the page
        in the background. Refresh once more to see the new time.
      </PageHeader>
      <Panel label="Generated at">{new Date().toISOString()}</Panel>
    </div>
  );
}
