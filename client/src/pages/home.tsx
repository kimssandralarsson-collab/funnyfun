import { useState } from "react";
import { Maximize, RefreshCw } from "lucide-react";

export default function Home() {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = async () => {
    const gameWrapper = document.getElementById("gameWrapper");
    if (!gameWrapper) return;

    try {
      if (!document.fullscreenElement) {
        await gameWrapper.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch (error) {
      console.error("Fullscreen error:", error);
    }
  };

  const refreshGame = () => {
    const gameFrame = document.getElementById("gameFrame") as HTMLIFrameElement;
    if (gameFrame) {
      gameFrame.src = gameFrame.src;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background">
      <div className="w-full max-w-7xl">
        <div 
          id="gameWrapper" 
          className="relative w-full pb-[56.25%] bg-[hsl(230,60%,5%)] rounded-lg overflow-hidden shadow-2xl mb-4"
        >
          <iframe
            id="gameFrame"
            src="/game/index.html"
            title="Friday Night Funkin Game"
            allow="autoplay; fullscreen"
            className="absolute top-0 left-0 w-full h-full border-none"
            data-testid="iframe-game"
          />
        </div>
        
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={toggleFullscreen}
            className="px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            data-testid="button-fullscreen"
          >
            <span className="flex items-center gap-2">
              <Maximize className="w-5 h-5" />
              <span>Fullscreen</span>
            </span>
          </button>
          <button
            onClick={refreshGame}
            className="px-6 py-3 bg-muted hover:bg-muted/80 text-foreground font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            data-testid="button-restart"
          >
            <span className="flex items-center gap-2">
              <RefreshCw className="w-5 h-5" />
              <span>Restart</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
