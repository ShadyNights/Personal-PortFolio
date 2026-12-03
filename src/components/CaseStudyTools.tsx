"use client";

import { useState } from "react";

export default function CaseStudyTools({ title }: { title: string }) {
  const [status, setStatus] = useState("");

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setStatus("LINK COPIED");
    } catch {
      setStatus("COPY NOT AVAILABLE");
    }
    window.setTimeout(() => setStatus(""), 1800);
  };

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: `${title} — Kashif Ansari`, text: `Engineering case study: ${title}`, url: window.location.href });
        setStatus("SHARE OPENED");
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") setStatus("SHARE UNAVAILABLE");
      }
    } else {
      await copyLink();
      return;
    }
    window.setTimeout(() => setStatus(""), 1800);
  };

  return (
    <div className="case-study-tools">
      <button type="button" onClick={copyLink}>Copy link <span>↗</span></button>
      <button type="button" onClick={share}>Share study <span>⇧</span></button>
      <span aria-live="polite">{status}</span>
    </div>
  );
}
