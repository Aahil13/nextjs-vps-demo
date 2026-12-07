import type { ReactNode } from "react";

export function PageHeader({
  badge,
  title,
  children,
}: {
  badge: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="mb-10">
      <span className="inline-flex items-center rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800 ring-1 ring-teal-200">
        {badge}
      </span>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-stone-600">{children}</p>
    </div>
  );
}

export function Panel({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
      <div className="text-xs font-medium uppercase tracking-wide text-stone-500">
        {label}
      </div>
      <div className="mt-2 break-all font-mono text-base text-stone-900">{children}</div>
    </div>
  );
}

export function PanelSkeleton({ label }: { label: string }) {
  return (
    <Panel label={label}>
      <span className="inline-block h-5 w-56 animate-pulse rounded bg-stone-200" />
    </Panel>
  );
}

export function Code({ children }: { children: ReactNode }) {
  return (
    <code className="rounded bg-stone-100 px-1.5 py-0.5 font-mono text-[0.9em] text-stone-800">
      {children}
    </code>
  );
}
