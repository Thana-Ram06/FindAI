export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] mt-8">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-md bg-foreground/90 flex items-center justify-center">
                <span className="text-background text-[10px] font-bold leading-none">AR</span>
              </div>
              <span className="text-sm font-semibold text-foreground">AI Ranker</span>
            </div>
            <p className="text-xs text-muted-foreground/70 max-w-xs leading-relaxed">
              A curated directory of the best AI tools, updated weekly.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8">
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors duration-200">About</a>
              <a href="#" className="hover:text-foreground transition-colors duration-200">Submit a tool</a>
              <a href="#" className="hover:text-foreground transition-colors duration-200">Contact</a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground/50">
            © 2026 AI Ranker. Curated tools.
          </p>
          <p className="text-xs text-muted-foreground/40">
            Made by{" "}
            <a
              href="https://x.com/tr_dev06?s=21"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground/60 hover:text-foreground underline underline-offset-2 transition-colors duration-200"
            >
              me
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
