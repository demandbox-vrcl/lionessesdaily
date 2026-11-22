import Link from "next/link";
import { categories } from "@/data/categories";

interface RelatedCategoriesProps {
  currentSlug: string;
}

export function RelatedCategories({ currentSlug }: RelatedCategoriesProps) {
  const related = categories.filter((c) => c.slug !== currentSlug).slice(0, 4);

  return (
    <section className="py-16 md:py-20">
      <div
        className="pb-5 mb-10"
        style={{ borderBottom: "1px solid var(--color-border)" }}
      >
        <p className="t-label" style={{ color: "var(--color-muted)" }}>
          MORE REVIEWS
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-0.5">
        {related.map((cat) => (
          <Link
            key={cat.slug}
            href={`/${cat.slug}`}
            className="group py-6 px-4 transition-all duration-150"
            style={{ borderBottom: "1px solid var(--color-border)" }}
          >
            <h3
              className="font-display text-xl font-semibold transition-colors duration-150 group-hover:!text-[var(--color-gold)]"
              style={{ color: "var(--color-cream)" }}
            >
              {cat.title}
            </h3>
            <p className="t-caption mt-1">{cat.products.length} products reviewed</p>
            <p
              className="t-label mt-3 transition-colors duration-150 group-hover:!text-[var(--color-gold-light)]"
              style={{ color: "var(--color-gold)" }}
            >
              View →
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
