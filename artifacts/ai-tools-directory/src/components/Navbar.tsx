import { Sun, Moon } from "lucide-react";

interface NavbarProps {
  isDark: boolean;
  onToggleDark: () => void;
}

export function Navbar({ isDark, onToggleDark }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <span className="text-lg font-semibold tracking-tight">
            ToolVault
          </span>
        </a>

        <nav className="flex items-center gap-6">
          <a
            href="#categories"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Categories
          </a>
          <a
            href="#trending"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Trending
          </a>
          <button
            onClick={onToggleDark}
            aria-label="Toggle dark mode"
            className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </nav>
      </div>
    </header>
  );
}
