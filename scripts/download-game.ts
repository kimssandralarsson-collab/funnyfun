import https from "https";
import fs from "fs";
import path from "path";
import { createWriteStream } from "fs";

const GAME_URL = "https://github.com/FunkinCrew/Funkin/releases/download/v0.7.5/funkin-html5.zip";
const DIST_DIR = path.resolve(process.cwd(), "dist", "public", "game");
const ZIP_PATH = path.resolve(process.cwd(), "funkin-html5.zip");

async function downloadFile(url: string, destination: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const file = createWriteStream(destination);
    
    https.get(url, (response) => {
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

async function downloadAndExtractGame(): Promise<void> {
  if (fs.existsSync(DIST_DIR)) {
    const files = fs.readdirSync(DIST_DIR);
    if (files.length > 0) {
      console.log("Game files already exist in dist, skipping download");
      return;
    }
  }

  if (!fs.existsSync(DIST_DIR)) {
    fs.mkdirSync(DIST_DIR, { recursive: true });
  }

  try {
    console.log("Downloading Friday Night Funkin game files...");
    await downloadFile(GAME_URL, ZIP_PATH);
    console.log("Download complete");

    console.log("Extracting game files...");
    await extractZip(ZIP_PATH, DIST_DIR);
    console.log("Extraction complete");

    fs.unlinkSync(ZIP_PATH);
    console.log("Game files ready for static deployment!");
  } catch (error) {
    console.error("Error during game setup:", error);
    throw error;
  }
}

downloadAndExtractGame();
