export default function Header() {
  return (
    <header className="relative z-10 border-b-4 border-primary/30 bg-card/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="font-game text-2xl md:text-3xl neon-text gradient-text">
              FNF
            </h1>
            <div className="hidden md:block h-8 w-px bg-border"></div>
            <span className="hidden md:inline-block font-sans text-sm text-muted-foreground">
              Web Edition v0.7.5
            </span>
          </div>
          <nav className="flex items-center gap-4">
            <a
              href="#game"
              className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
              data-testid="link-play"
            >
              Play
            </a>
            <a
              href="#controls"
              className="px-4 py-2 text-sm font-medium text-foreground hover:text-secondary transition-colors"
              data-testid="link-controls"
            >
              Controls
            </a>
            <a
              href="https://github.com/FunkinCrew/Funkin"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm font-medium text-foreground hover:text-accent transition-colors"
              data-testid="link-github"
            >
              GitHub
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
