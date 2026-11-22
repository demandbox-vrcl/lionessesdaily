"use client";

import { useState } from "react";

interface ShareButtonsProps {
  url: string;
  title: string;
}

export function ShareButtons({ url, title }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const encoded = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-center gap-4">
      <span className="t-label" style={{ color: "var(--color-muted)" }}>
        SHARE
      </span>
      <a
        href={`https://twitter.com/intent/tweet?url=${encoded}&text=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        className="t-label transition-colors duration-150 hover:!text-[var(--color-gold)]"
        style={{ color: "var(--color-cream-dim)" }}
      >
        X / Twitter
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encoded}`}
        target="_blank"
        rel="noopener noreferrer"
        className="t-label transition-colors duration-150 hover:!text-[var(--color-gold)]"
        style={{ color: "var(--color-cream-dim)" }}
      >
        Facebook
      </a>
      <button
        onClick={handleCopy}
        className="t-label transition-colors duration-150 hover:!text-[var(--color-gold)]"
        style={{ color: copied ? "var(--color-gold)" : "var(--color-cream-dim)" }}
      >
        {copied ? "Copied!" : "Copy Link"}
      </button>
    </div>
  );
}
