import { Gamepad2, CheckCircle2 } from "lucide-react";

export default function ControlsInfo() {
  return (
    <section id="controls" className="py-12 md:py-16 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h3 className="font-game text-2xl md:text-3xl text-center mb-12 neon-text gradient-text">
            How to Play
          </h3>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-card/50 backdrop-blur-sm rounded-xl p-8 border-2 border-border hover:border-primary/50 transition-colors pixel-corners">
              <h4 className="font-game text-xl mb-6 text-primary flex items-center gap-3">
                <Gamepad2 className="w-6 h-6" />
                Game Controls
              </h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-foreground">Left Arrow</span>
                  <kbd className="inline-flex items-center justify-center min-w-10 h-10 px-3 bg-muted border-2 border-primary rounded font-game text-xs text-primary shadow-[0_0_10px_hsl(189,100%,50%,0.3)] data-testid">
                    ←
                  </kbd>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-foreground">Down Arrow</span>
                  <kbd className="inline-flex items-center justify-center min-w-10 h-10 px-3 bg-muted border-2 border-primary rounded font-game text-xs text-primary shadow-[0_0_10px_hsl(189,100%,50%,0.3)]">
                    ↓
                  </kbd>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-foreground">Up Arrow</span>
                  <kbd className="inline-flex items-center justify-center min-w-10 h-10 px-3 bg-muted border-2 border-primary rounded font-game text-xs text-primary shadow-[0_0_10px_hsl(189,100%,50%,0.3)]">
                    ↑
                  </kbd>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-foreground">Right Arrow</span>
                  <kbd className="inline-flex items-center justify-center min-w-10 h-10 px-3 bg-muted border-2 border-primary rounded font-game text-xs text-primary shadow-[0_0_10px_hsl(189,100%,50%,0.3)]">
                    →
                  </kbd>
                </div>
                <div className="pt-4 border-t border-border mt-6">
                  <div className="flex items-center justify-between">
                    <span className="text-foreground">Alternative</span>
                    <div className="flex gap-2">
                      <kbd className="inline-flex items-center justify-center min-w-10 h-10 px-3 bg-muted border-2 border-primary rounded font-game text-xs text-primary shadow-[0_0_10px_hsl(189,100%,50%,0.3)]">
                        A
                      </kbd>
                      <kbd className="inline-flex items-center justify-center min-w-10 h-10 px-3 bg-muted border-2 border-primary rounded font-game text-xs text-primary shadow-[0_0_10px_hsl(189,100%,50%,0.3)]">
                        S
                      </kbd>
                      <kbd className="inline-flex items-center justify-center min-w-10 h-10 px-3 bg-muted border-2 border-primary rounded font-game text-xs text-primary shadow-[0_0_10px_hsl(189,100%,50%,0.3)]">
                        W
                      </kbd>
                      <kbd className="inline-flex items-center justify-center min-w-10 h-10 px-3 bg-muted border-2 border-primary rounded font-game text-xs text-primary shadow-[0_0_10px_hsl(189,100%,50%,0.3)]">
                        D
                      </kbd>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card/50 backdrop-blur-sm rounded-xl p-8 border-2 border-border hover:border-secondary/50 transition-colors pixel-corners">
              <h4 className="font-game text-xl mb-6 text-secondary flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6" />
                Instructions
              </h4>
              <ul className="space-y-4 text-foreground">
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">▸</span>
                  <span>Press the arrow keys in time with the music when the arrows reach the top</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-secondary mt-1">▸</span>
                  <span>Match the rhythm and don't miss too many notes or you'll lose!</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">▸</span>
                  <span>Complete all weeks to unlock new songs and harder difficulties</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">▸</span>
                  <span>Use ENTER to select and ESC to go back in menus</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-xl p-8 border-2 border-primary/30 pixel-corners">
            <h4 className="font-game text-xl mb-6 text-center gradient-text flex items-center justify-center gap-3">
              <svg className="w-6 h-6 text-accent" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
              </svg>
              Pro Tips
            </h4>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl mb-2">🎯</div>
                <h5 className="font-semibold text-foreground mb-2">Timing is Key</h5>
                <p className="text-sm text-muted-foreground">Focus on the rhythm, not just the visuals</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🎵</div>
                <h5 className="font-semibold text-foreground mb-2">Listen Carefully</h5>
                <p className="text-sm text-muted-foreground">Use headphones for the best experience</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">💪</div>
                <h5 className="font-semibold text-foreground mb-2">Practice Makes Perfect</h5>
                <p className="text-sm text-muted-foreground">Start on Easy and work your way up</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
