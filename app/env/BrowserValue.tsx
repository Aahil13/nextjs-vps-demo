"use client";
import { useEffect, useState } from "react";
import { Panel } from "../components/ui";

export function BrowserValue() {
  const [value, setValue] = useState("...");
  useEffect(() => {
    setValue(process.env.NEXT_PUBLIC_SITE_NAME ?? "not set");
  }, []);
  return <Panel label="Public value, as the browser sees it">{value}</Panel>;
}
