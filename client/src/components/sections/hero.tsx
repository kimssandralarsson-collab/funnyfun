export default function Hero() {
  return (
    <section className="relative py-12 md:py-20 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-primary rounded-full blur-3xl animate-pulse-glow"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-secondary rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "1s" }}></div>
        <div className="absolute top-1/2 left-1/2 w-36 h-36 bg-accent rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "0.5s" }}></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="font-game text-4xl md:text-6xl lg:text-7xl mb-6 neon-text">
            <span className="block gradient-text mb-2">Friday Night</span>
            <span className="block gradient-text">Funkin'</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
            The rhythm game that started it all. Battle opponents in musical showdowns!
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
            <span className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-primary font-medium">
              🎵 Week 1-7 Available
            </span>
            <span className="px-4 py-2 bg-secondary/10 border border-secondary/30 rounded-full text-secondary font-medium">
              ⚡ Erect Difficulty
            </span>
            <span className="px-4 py-2 bg-accent/10 border border-accent/30 rounded-full text-accent font-medium">
              🎮 HTML5 Build
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
