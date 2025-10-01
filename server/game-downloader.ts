import https from "https";
import fs from "fs";
import path from "path";
import { createWriteStream } from "fs";

const GAME_URL = "https://github.com/FunkinCrew/Funkin/releases/download/v0.7.5/funkin-html5.zip";
const GAME_DIR = path.resolve(import.meta.dirname, "..", "game");
const ZIP_PATH = path.resolve(import.meta.dirname, "..", "funkin-html5.zip");

async function downloadFile(url: string, destination: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const file = createWriteStream(destination);
    
    https.get(url, (response) => {
      // Handle redirects
      if (response.statusCode === 302 || response.statusCode === 301) {
        const redirectUrl = response.headers.location;
        if (redirectUrl) {
          file.close();
          fs.unlinkSync(destination);
          return downloadFile(redirectUrl, destination).then(resolve).catch(reject);
        }
      }

      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download: ${response.statusCode}`));
        return;
      }

      response.pipe(file);

      file.on("finish", () => {
        file.close();
        resolve();
      });
    }).on("error", (err) => {
      fs.unlinkSync(destination);
      reject(err);
    });
  });
}

async function extractZip(zipPath: string, targetDir: string): Promise<void> {
  const AdmZip = (await import("adm-zip")).default;
  
  const zip = new AdmZip(zipPath);
  zip.extractAllTo(targetDir, true);
}

export async function downloadAndExtractGame(): Promise<void> {
  // Check if game directory already exists and has files
  if (fs.existsSync(GAME_DIR)) {
    const files = fs.readdirSync(GAME_DIR);
    if (files.length > 0) {
      console.log("Game files already exist, skipping download");
      return;
    }
  }

  // Create game directory if it doesn't exist
  if (!fs.existsSync(GAME_DIR)) {
    fs.mkdirSync(GAME_DIR, { recursive: true });
  }

  try {
    // Download the ZIP file
    console.log("Downloading game files...");
    await downloadFile(GAME_URL, ZIP_PATH);
    console.log("Download complete");

    // Extract the ZIP file
    console.log("Extracting game files...");
    await extractZip(ZIP_PATH, GAME_DIR);
    console.log("Extraction complete");

    // Clean up the ZIP file
    fs.unlinkSync(ZIP_PATH);
    console.log("Setup complete!");
  } catch (error) {
    console.error("Error during game setup:", error);
    throw error;
  }
}
