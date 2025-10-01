import type { Express } from "express";
import { createServer, type Server } from "http";
import express from "express";
import path from "path";
import { downloadAndExtractGame } from "./game-downloader";
import { log } from "./vite";

export async function registerRoutes(app: Express): Promise<Server> {
  // Download and extract the game on server startup
  try {
    log("Downloading Friday Night Funkin' HTML5 game...");
    await downloadAndExtractGame();
    log("Game files ready!");
  } catch (error) {
    log(`Error setting up game files: ${error}`, "error");
  }

  // Serve the game files statically
  const gamePath = path.resolve(import.meta.dirname, "..", "game");
  app.use("/game", express.static(gamePath, {
    setHeaders: (res) => {
      res.setHeader("Cross-Origin-Embedder-Policy", "require-corp");
      res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
    }
  }));

  const httpServer = createServer(app);

  return httpServer;
}
