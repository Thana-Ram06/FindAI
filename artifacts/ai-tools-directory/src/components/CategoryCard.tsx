import { Link } from "wouter";
import type { Category } from "@/data/tools";

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link href={`/category/${category.slug}`}>
      <div className="group text-left w-full p-5 rounded-2xl border border-white/[0.07] bg-card hover:border-white/20 hover:bg-white/[0.04] hover:scale-[1.03] active:scale-[0.99] transition-all duration-300 ease-in-out cursor-pointer">
        <div className="mb-4">
          <span className="text-2xl leading-none">{category.icon}</span>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-1.5 group-hover:text-white transition-colors duration-200">
            {category.name}
          </h3>
          <p className="text-xs text-muted-foreground">
            {category.toolCount} tools
          </p>
        </div>
        <div className="mt-4 flex items-center gap-1">
          <span className="text-xs text-muted-foreground/70 group-hover:text-muted-foreground transition-colors duration-200">
            View tools
          </span>
          <span className="text-xs text-muted-foreground/70 group-hover:text-muted-foreground group-hover:translate-x-0.5 transition-all duration-200 inline-block">
            →
          </span>
        </div>
      </div>
    </Link>
  );
}
