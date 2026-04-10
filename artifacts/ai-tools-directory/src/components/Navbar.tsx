import { Sun, Moon } from "lucide-react";

interface NavbarProps {
  isDark: boolean;
  onToggleDark: () => void;
}

export function Navbar({ isDark, onToggleDark }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.07] bg-background/70 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2 group">
          <div className="w-7 h-7 rounded-lg bg-foreground/90 flex items-center justify-center">
            <span className="text-background text-xs font-bold leading-none">TV</span>
          </div>
          <span className="text-[15px] font-semibold tracking-tight text-foreground">
            ToolVault
          </span>
        </a>

        <nav className="flex items-center gap-1">
          <a
            href="#categories"
            className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground rounded-md hover:bg-white/[0.05] transition-all duration-200 cursor-pointer"
          >
            Categories
          </a>
          <a
            href="#trending"
            className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground rounded-md hover:bg-white/[0.05] transition-all duration-200 cursor-pointer"
          >
            Trending
          </a>
          <a
            href="#featured"
            className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground rounded-md hover:bg-white/[0.05] transition-all duration-200 cursor-pointer"
          >
            Featured
          </a>
          <div className="w-px h-4 bg-border mx-1" />
          <button
            onClick={onToggleDark}
            aria-label="Toggle dark mode"
            className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-white/[0.05] transition-all duration-200 cursor-pointer"
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </nav>
      </div>
    </header>
  );
}
