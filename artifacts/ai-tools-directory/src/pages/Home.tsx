import type { ReactNode } from "react";
import { Link } from "wouter";
import { Hero } from "@/components/Hero";
import { CategoryCard } from "@/components/CategoryCard";
import { ToolCard } from "@/components/ToolCard";
import { FeaturedTool } from "@/components/FeaturedTool";
import { categories, trendingTools } from "@/data/tools";
import { TrendingUp, LayoutGrid, ArrowRight } from "lucide-react";

function SectionLabel({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2">
      {icon}
      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
        {label}
      </span>
    </div>
  );
}

function Divider() {
  return <div className="border-t border-white/[0.06]" />;
}

export function Home() {
  return (
    <main>
      <Hero />

      <Divider />
      <FeaturedTool />

      <Divider />

      {/* Categories */}
      <section id="categories" className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <SectionLabel
              icon={<LayoutGrid size={14} className="text-muted-foreground" />}
              label="Browse by Category"
            />
            <Link href="/category/productivity">
              <span className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors duration-200 cursor-pointer">
                View all <ArrowRight size={12} />
              </span>
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* Trending Tools */}
      <section id="trending" className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <SectionLabel
              icon={<TrendingUp size={14} className="text-muted-foreground" />}
              label="Trending This Week"
            />
            <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors duration-200 cursor-pointer">
              View all <ArrowRight size={12} />
            </button>
          </div>
          <div className="flex flex-col gap-2">
            {trendingTools.map((tool, i) => (
              <ToolCard key={tool.id} tool={tool} rank={i + 1} />
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* CTA Banner */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="relative rounded-2xl border border-white/[0.08] bg-card p-10 md:p-14 text-center overflow-hidden">
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="w-80 h-40 rounded-full blur-[80px] bg-white/[0.04]" />
            </div>
            <div className="relative">
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4 gradient-text">
                Know a great AI tool?
              </h2>
              <p className="text-muted-foreground text-sm mb-8 max-w-sm mx-auto leading-relaxed">
                Help the community discover better tools. Submit your favorites and keep the directory growing.
              </p>
              <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background text-sm font-semibold hover:opacity-90 active:scale-[0.98] transition-all duration-200 cursor-pointer">
                Submit a tool
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
