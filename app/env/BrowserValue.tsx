"use client";
import { useEffect, useState } from "react";

export function BrowserValue() {
  const [value, setValue] = useState("...");
  useEffect(() => {
    setValue(process.env.NEXT_PUBLIC_SITE_NAME ?? "not set");
  }, []);
  return <p>Public, as the browser sees it: {value}</p>;
}