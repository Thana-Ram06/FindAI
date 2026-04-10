import { Star, ExternalLink } from "lucide-react";
import type { Tool } from "@/data/tools";

interface ToolCardProps {
  tool: Tool;
  rank: number;
}

const pricingColors = {
  Free: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20",
  Freemium: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  Paid: "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
};

export function ToolCard({ tool, rank }: ToolCardProps) {
  return (
    <div className="group flex items-center gap-5 p-5 rounded-xl border border-border/60 bg-card hover:border-border hover:bg-accent/20 transition-all duration-200">
      <div className="flex-shrink-0 w-8 text-center">
        <span className="text-sm font-medium text-muted-foreground">
          #{rank}
        </span>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2.5 mb-1.5">
          <h3 className="text-sm font-semibold text-foreground">{tool.name}</h3>
          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs bg-muted text-muted-foreground border border-border/50">
            {tool.tag}
          </span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-1">
          {tool.description}
        </p>
      </div>

      <div className="flex items-center gap-3 flex-shrink-0">
        <div className="flex items-center gap-1">
          <Star size={12} className="fill-amber-400 text-amber-400" />
          <span className="text-xs font-medium text-foreground">{tool.rating}</span>
        </div>
        <span
          className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border ${pricingColors[tool.pricing]}`}
        >
          {tool.pricing}
        </span>
        <a
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
          className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors opacity-0 group-hover:opacity-100"
          onClick={(e) => e.stopPropagation()}
        >
          <ExternalLink size={13} />
        </a>
      </div>
    </div>
  );
}
