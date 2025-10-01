import { useState } from "react";
import { Maximize, RefreshCw } from "lucide-react";

export default function GameControls() {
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
    <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
      <div className="flex items-center gap-3">
        <button
          onClick={toggleFullscreen}
          className="px-6 py-3 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-primary-foreground font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 neon-border"
          data-testid="button-fullscreen"
        >
          <span className="flex items-center gap-2">
            <Maximize className="w-5 h-5" />
            <span className="hidden sm:inline">Fullscreen</span>
          </span>
        </button>
        <button
          onClick={refreshGame}
          className="px-6 py-3 bg-muted hover:bg-muted/80 text-foreground font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          data-testid="button-restart"
        >
          <span className="flex items-center gap-2">
            <RefreshCw className="w-5 h-5" />
            <span className="hidden sm:inline">Restart</span>
          </span>
        </button>
      </div>
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path>
        </svg>
        <span>Press ESC to exit fullscreen</span>
      </div>
    </div>
  );
}
