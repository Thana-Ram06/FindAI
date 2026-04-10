import { ArrowRight } from "lucide-react";
import type { Category } from "@/data/tools";

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <button className="group text-left w-full p-5 rounded-xl border border-border/60 bg-card hover:border-border hover:bg-accent/30 transition-all duration-200">
      <div className="flex items-start justify-between mb-3">
        <span className="text-2xl">{category.icon}</span>
        <ArrowRight
          size={14}
          className="text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all mt-1"
        />
      </div>
      <div>
        <h3 className="text-sm font-medium text-foreground mb-1">
          {category.name}
        </h3>
        <p className="text-xs text-muted-foreground">
          {category.toolCount} tools
        </p>
      </div>
      <div className="mt-3">
        <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">
          View tools →
        </span>
      </div>
    </button>
  );
}
