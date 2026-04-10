export function Footer() {
  return (
    <footer className="border-t border-border/50 py-10 px-6 mt-20">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold">ToolVault</span>
        </div>
        <p className="text-sm text-muted-foreground">
          © 2026 ToolVault. Curated tools.
        </p>
        <div className="flex items-center gap-5 text-sm text-muted-foreground">
          <a href="#" className="hover:text-foreground transition-colors">
            About
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            Submit a tool
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
