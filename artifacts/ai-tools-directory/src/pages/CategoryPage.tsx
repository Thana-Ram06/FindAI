import { Link } from "wouter";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { allTools, categories } from "@/data/tools";
import type { PricingLabel } from "@/data/tools";

const pricingColors: Record<PricingLabel, string> = {
  Free: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  Freemium: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  Paid: "text-amber-400 bg-amber-400/10 border-amber-400/20",
};

interface CategoryPageProps {
  slug: string;
}

export function CategoryPage({ slug }: CategoryPageProps) {
  const category = categories.find((c) => c.slug === slug);
  const tools = allTools.filter((t) => t.category === slug);

  return (
    <main className="min-h-screen">
      {/* Back + Header */}
      <section className="pt-28 pb-10 px-6 border-b border-white/[0.06]">
        <div className="max-w-5xl mx-auto">
          <Link href="/">
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors duration-200 cursor-pointer mb-6 group">
              <ArrowLeft size={13} className="group-hover:-translate-x-0.5 transition-transform duration-200" />
              Back to Home
            </span>
          </Link>

          <div className="flex items-center gap-3 mb-3">
            <span className="text-4xl">{category?.icon ?? "🗂️"}</span>
            <h1 className="font-serif text-3xl md:text-4xl gradient-text">
              {category?.name ?? slug}
            </h1>
          </div>
          <p className="text-sm text-muted-foreground">
            {tools.length} tool{tools.length !== 1 ? "s" : ""} in this category
          </p>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-14 px-6">
        <div className="max-w-5xl mx-auto">
          {tools.length === 0 ? (
            <div className="text-center py-24">
              <span className="text-4xl mb-4 block">🛠️</span>
              <p className="text-muted-foreground text-sm">
                No tools available yet. Coming soon.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {tools.map((tool) => (
                <a
                  key={tool.id}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block p-5 rounded-2xl border border-white/[0.07] bg-card hover:border-white/20 hover:bg-white/[0.04] hover:scale-[1.02] active:scale-[0.99] transition-all duration-300 ease-in-out cursor-pointer"
                >
                  {/* Top row */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl leading-none">{tool.emoji}</span>
                      <div>
                        <h3 className="text-sm font-semibold text-foreground group-hover:text-white transition-colors duration-200 leading-tight">
                          {tool.name}
                        </h3>
                        <span className="text-[10px] text-muted-foreground/60 uppercase tracking-wider">
                          {tool.tag}
                        </span>
                      </div>
                    </div>
                    <ExternalLink
                      size={13}
                      className="text-muted-foreground/30 group-hover:text-muted-foreground transition-colors duration-200 mt-0.5 flex-shrink-0"
                    />
                  </div>

                  {/* Description */}
                  <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                    {tool.description}
                  </p>

                  {/* Footer row */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${pricingColors[tool.pricing]}`}
                    >
                      {tool.pricing}
                    </span>
                    <div className="flex items-center gap-1">
                      <span className="text-amber-400 text-xs">★</span>
                      <span className="text-xs text-muted-foreground">{tool.rating}</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
