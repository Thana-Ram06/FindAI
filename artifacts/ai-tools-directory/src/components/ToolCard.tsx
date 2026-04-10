import { Star, ExternalLink } from "lucide-react";
import type { Tool } from "@/data/tools";

interface ToolCardProps {
  tool: Tool;
  rank: number;
}

const pricingStyles = {
  Free: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Freemium: "bg-sky-500/10 text-sky-400 border-sky-500/20",
  Paid: "bg-orange-500/10 text-orange-400 border-orange-500/20",
};

const rankColors = [
  "text-amber-400",
  "text-slate-300",
  "text-orange-500",
];

export function ToolCard({ tool, rank }: ToolCardProps) {
  return (
    <a
      href={tool.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-5 p-5 rounded-2xl border border-white/[0.07] bg-card hover:border-white/[0.14] hover:bg-white/[0.02] transition-all duration-300 ease-in-out cursor-pointer"
    >
      {/* Rank badge */}
      <div className="flex-shrink-0 w-8 flex items-center justify-center">
        <span className={`tabular-nums ${rank <= 3 ? `text-sm font-bold ${rankColors[rank - 1]}` : "text-xs font-medium text-muted-foreground/40"}`}>
          #{rank}
        </span>
      </div>

      {/* Tool icon placeholder */}
      <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center">
        <span className="text-lg leading-none select-none">
          {tool.emoji ?? tool.name[0]}
        </span>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2.5 mb-1">
          <h3 className="text-[14px] font-semibold text-foreground group-hover:text-white transition-colors duration-200">
            {tool.name}
          </h3>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/[0.06] text-muted-foreground border border-white/[0.08]">
            {tool.tag}
          </span>
        </div>
        <p className="text-[13px] text-muted-foreground leading-relaxed line-clamp-1">
          {tool.description}
        </p>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3 flex-shrink-0">
        {/* Rating */}
        <div className="hidden sm:flex items-center gap-1">
          <Star size={11} className="fill-amber-400 text-amber-400" />
          <span className="text-xs font-semibold text-foreground/80">{tool.rating}</span>
        </div>

        {/* Pricing */}
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-medium border ${pricingStyles[tool.pricing]}`}>
          {tool.pricing}
        </span>

        {/* External link */}
        <div className="p-1.5 rounded-lg text-muted-foreground/40 group-hover:text-muted-foreground group-hover:bg-white/[0.05] transition-all duration-200">
          <ExternalLink size={13} />
        </div>
      </div>
    </a>
  );
}
