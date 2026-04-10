import { Search, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative py-24 px-6 overflow-hidden">
      {/* Radial glow behind hero */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        aria-hidden="true"
      >
        <div className="w-[600px] h-[400px] rounded-full opacity-[0.06] dark:opacity-[0.12] blur-[100px] bg-white" />
      </div>

      <div className="relative max-w-3xl mx-auto text-center">
        {/* Badge */}
        <div className="animate-fade-up inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/[0.06] text-muted-foreground border border-white/[0.09] mb-8 cursor-default">
          <Sparkles size={11} className="text-amber-400" />
          <span>200+ AI tools curated and ranked</span>
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse ml-0.5" />
        </div>

        {/* Heading */}
        <h1 className="animate-fade-up delay-100 font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.08] tracking-tight mb-6 gradient-text">
          Find the Best AI Tool{" "}
          <span className="italic">for Any Task</span>
        </h1>

        {/* Subtext */}
        <p className="animate-fade-up delay-200 text-base md:text-lg text-muted-foreground max-w-lg mx-auto mb-10 leading-relaxed">
          A curated directory of the most powerful AI tools. Discover, compare,
          and find exactly what you need to work smarter.
        </p>

        {/* Search bar */}
        <div className="animate-fade-up delay-300 relative max-w-lg mx-auto">
          <Search
            size={16}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
          />
          <input
            type="search"
            placeholder="Search tools, categories, use cases..."
            className="search-glow w-full pl-12 pr-5 py-4 rounded-full border border-white/[0.1] bg-white/[0.04] text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-white/[0.2] transition-all duration-300 ease-in-out"
          />
        </div>

        {/* Stats */}
        <div className="animate-fade-up delay-400 mt-8 flex items-center justify-center gap-6 text-xs text-muted-foreground/70">
          <span className="flex items-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-muted-foreground/40" />
            200+ tools
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-muted-foreground/40" />
            8 categories
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-muted-foreground/40" />
            Updated weekly
          </span>
        </div>
      </div>
    </section>
  );
}
