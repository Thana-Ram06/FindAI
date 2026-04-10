import { ArrowUpRight, Star, Zap } from "lucide-react";

export function FeaturedTool() {
  return (
    <section id="featured" className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Label */}
        <div className="flex items-center gap-2.5 mb-6">
          <Zap size={14} className="text-amber-400" />
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
            Featured Tool of the Week
          </span>
        </div>

        {/* Card */}
        <a
          href="https://claude.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block rounded-2xl border border-white/[0.09] bg-card p-8 md:p-10 overflow-hidden hover:border-white/[0.16] transition-all duration-300 ease-in-out cursor-pointer"
        >
          {/* Background glow */}
          <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full blur-[80px] bg-violet-500/[0.07] group-hover:bg-violet-500/[0.12] transition-all duration-500" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full blur-[80px] bg-blue-500/[0.05] group-hover:bg-blue-500/[0.09] transition-all duration-500" />

          <div className="relative flex flex-col md:flex-row md:items-center gap-8">
            {/* Left */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-2xl">
                  🤖
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-white transition-colors duration-200">
                    Claude
                  </h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <Star size={11} className="fill-amber-400 text-amber-400" />
                    <span className="text-xs text-muted-foreground font-medium">4.9</span>
                    <span className="text-muted-foreground/30 text-xs">·</span>
                    <span className="text-xs text-muted-foreground">by Anthropic</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed max-w-xl mb-6">
                The most capable AI assistant for complex reasoning, nuanced writing, and long-context analysis.
                Claude excels at understanding intent and delivering thoughtful, accurate responses — now with
                extended context windows up to 200K tokens.
              </p>

              <div className="flex flex-wrap gap-2">
                {["Assistant", "Writing", "Analysis", "Coding", "Research"].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-white/[0.05] text-muted-foreground border border-white/[0.07]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right */}
            <div className="flex flex-col items-start md:items-end gap-4 flex-shrink-0">
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Freemium
              </span>
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-foreground text-background text-sm font-semibold group-hover:opacity-90 transition-opacity">
                Try Claude
                <ArrowUpRight size={14} />
              </div>
            </div>
          </div>
        </a>
      </div>
    </section>
  );
}
