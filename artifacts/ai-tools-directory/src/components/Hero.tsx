import { Search } from "lucide-react";

export function Hero() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-muted text-muted-foreground border border-border/50 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          Updated weekly with the best AI tools
        </div>

        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.1] tracking-tight text-foreground mb-6">
          Find the Best AI Tool{" "}
          <span className="italic">for Any Task</span>
        </h1>

        <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
          A curated directory of the most powerful AI tools. Discover, compare,
          and find exactly what you need to work smarter.
        </p>

        <div className="relative max-w-lg mx-auto">
          <Search
            size={16}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
          />
          <input
            type="search"
            placeholder="Search tools, categories, use cases..."
            className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-ring/30 transition-all"
          />
        </div>

        <div className="mt-6 flex items-center justify-center gap-6 text-sm text-muted-foreground">
          <span>200+ tools curated</span>
          <span className="w-1 h-1 rounded-full bg-border" />
          <span>8 categories</span>
          <span className="w-1 h-1 rounded-full bg-border" />
          <span>Updated weekly</span>
        </div>
      </div>
    </section>
  );
}
