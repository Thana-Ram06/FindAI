import { Hero } from "@/components/Hero";
import { CategoryCard } from "@/components/CategoryCard";
import { ToolCard } from "@/components/ToolCard";
import { categories, trendingTools } from "@/data/tools";
import { TrendingUp, Grid3X3 } from "lucide-react";

export function Home() {
  return (
    <main>
      <Hero />

      {/* Categories */}
      <section id="categories" className="py-16 px-6 border-t border-border/50">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-2.5 mb-8">
            <Grid3X3 size={16} className="text-muted-foreground" />
            <h2 className="text-sm font-semibold text-foreground uppercase tracking-widest">
              Browse by Category
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Tools */}
      <section id="trending" className="py-16 px-6 border-t border-border/50">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2.5">
              <TrendingUp size={16} className="text-muted-foreground" />
              <h2 className="text-sm font-semibold text-foreground uppercase tracking-widest">
                Trending Tools
              </h2>
            </div>
            <button className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              View all →
            </button>
          </div>
          <div className="flex flex-col gap-2.5">
            {trendingTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} rank={tool.id} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="rounded-2xl border border-border/60 bg-card p-10 text-center">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
              Know a great AI tool?
            </h2>
            <p className="text-muted-foreground text-sm mb-6 max-w-sm mx-auto">
              Help the community by submitting your favorite tools and keep the directory growing.
            </p>
            <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-foreground text-background text-sm font-medium hover:opacity-90 transition-opacity">
              Submit a tool
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
