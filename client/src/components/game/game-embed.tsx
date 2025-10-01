import GameControls from "./game-controls";

export default function GameEmbed() {
  return (
    <section id="game" className="py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div id="gameWrapper" className="relative w-full pb-[56.25%] bg-[hsl(230,60%,5%)] rounded-lg overflow-hidden neon-border mb-6">
            <iframe
              id="gameFrame"
              src="/game/index.html"
              title="Friday Night Funkin Game"
              allow="autoplay; fullscreen"
              className="absolute top-0 left-0 w-full h-full border-none"
              data-testid="iframe-game"
            />
          </div>
          <GameControls />
        </div>
      </div>
    </section>
  );
}
