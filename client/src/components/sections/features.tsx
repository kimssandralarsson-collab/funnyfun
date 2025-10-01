export default function Features() {
  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h3 className="font-game text-2xl md:text-3xl text-center mb-12 neon-text gradient-text">
            What's Included
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border-2 border-border hover:border-primary/50 transition-all hover:transform hover:scale-105 pixel-corners">
              <div className="text-4xl mb-4 text-center">📅</div>
              <h5 className="font-game text-sm mb-3 text-center text-primary">Week 1-7</h5>
              <p className="text-sm text-muted-foreground text-center">All story mode weeks with classic opponents</p>
            </div>
            <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border-2 border-border hover:border-secondary/50 transition-all hover:transform hover:scale-105 pixel-corners">
              <div className="text-4xl mb-4 text-center">🎸</div>
              <h5 className="font-game text-sm mb-3 text-center text-secondary">Erect Mix</h5>
              <p className="text-sm text-muted-foreground text-center">Remixed tracks with harder difficulty</p>
            </div>
            <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border-2 border-border hover:border-accent/50 transition-all hover:transform hover:scale-105 pixel-corners">
              <div className="text-4xl mb-4 text-center">🎨</div>
              <h5 className="font-game text-sm mb-3 text-center text-accent">Freeplay</h5>
              <p className="text-sm text-muted-foreground text-center">Play any unlocked song anytime</p>
            </div>
            <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border-2 border-border hover:border-primary/50 transition-all hover:transform hover:scale-105 pixel-corners">
              <div className="text-4xl mb-4 text-center">🏆</div>
              <h5 className="font-game text-sm mb-3 text-center text-primary">Rankings</h5>
              <p className="text-sm text-muted-foreground text-center">Track your scores and rankings</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
