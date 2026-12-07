import { cacheLife } from "next/cache";
import { PageHeader, Panel, Code } from "../components/ui";

export default async function About() {
  "use cache";
  cacheLife("max");

  return (
    <div>
      <PageHeader badge="Static · cached for 30 days" title="Static page">
        This page was rendered once, during <Code>next build</Code>. Every visitor
        gets the same HTML, so refreshing never changes the time below.
      </PageHeader>
      <Panel label="Built at">{new Date().toISOString()}</Panel>
    </div>
  );
}
