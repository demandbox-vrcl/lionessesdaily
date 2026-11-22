"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/types";
import { buildAffiliateUrl, trackClick } from "@/lib/tracking";

interface StickyBuyButtonProps {
  product: Product;
  categorySlug: string;
}

export function StickyBuyButton({ product, categorySlug }: StickyBuyButtonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!product.isClient) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden transition-transform duration-300"
      style={{
        transform: visible ? "translateY(0)" : "translateY(100%)",
        backgroundColor: "var(--color-surface)",
        borderTop: "1px solid var(--color-border-gold)",
      }}
    >
      <div className="flex items-center justify-between px-5 py-3">
        <div className="flex flex-col min-w-0 mr-3">
          <span
            className="font-display text-base font-semibold truncate"
            style={{ color: "var(--color-cream)" }}
          >
            {product.brand} {product.name}
          </span>
          <span className="t-caption">{product.price}</span>
        </div>
        <a
          href={buildAffiliateUrl(product, categorySlug)}
          onClick={() => trackClick(product, categorySlug)}
          target="_blank"
          rel="nofollow sponsored"
          className="flex-shrink-0 font-body text-[11px] font-semibold uppercase tracking-[0.1em] px-6 py-2.5 rounded-[2px] transition-colors duration-150"
          style={{
            backgroundColor: "var(--color-gold)",
            color: "var(--color-bg)",
          }}
        >
          Buy Now →
        </a>
      </div>
    </div>
  );
}
