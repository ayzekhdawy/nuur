#!/usr/bin/env node
// Copy MCP server's SQLite DB to the Next.js data directory
const fs = require("fs");
const path = require("path");

const possibleSources = [
  // Try common locations
  path.join(process.env.HOME || "", ".openclaw", "workspace", "quran-mcp", "data", "quran_data.db"),
  path.join(process.env.HOME || "", "quran-mcp", "data", "quran_data.db"),
  path.join(process.cwd(), "..", "quran-mcp", "data", "quran_data.db"),
  // Railway/cloud — we'll need to download
];

const destDir = path.join(process.cwd(), "data");
const destPath = path.join(destDir, "quran_data.db");

// If already exists, skip
if (fs.existsSync(destPath)) {
  console.log("✓ DB already exists at", destPath);
  process.exit(0);
}

fs.mkdirSync(destDir, { recursive: true });

for (const src of possibleSources) {
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, destPath);
    console.log("✓ Copied from", src, "→", destPath);
    process.exit(0);
  }
}

console.log("⚠ No local DB found. Place quran_data.db in ./data/ directory.");
console.log("  Searched:", possibleSources);
process.exit(0);