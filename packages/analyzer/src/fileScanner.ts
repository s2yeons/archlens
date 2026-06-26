import fs from "fs";
import path from "path";

const ALLOWED_EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx"]);

export interface ScanResult {
  files: string[];
  totalFiles: number;
}

export function scanFiles(projectPath: string): ScanResult {
  const files: string[] = [];
  walkDir(projectPath, files);
  return { files, totalFiles: files.length };
}

function walkDir(dir: string, results: string[]): void {
  let entries: fs.Dirent[];
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }

  for (const entry of entries) {
    if (shouldSkip(entry.name)) continue;

    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      walkDir(fullPath, results);
    } else if (entry.isFile() && ALLOWED_EXTENSIONS.has(path.extname(entry.name))) {
      results.push(fullPath);
    }
  }
}

const SKIP_DIRS = new Set(["node_modules", ".git", ".next", "dist", "build", ".turbo", "coverage"]);

function shouldSkip(name: string): boolean {
  return SKIP_DIRS.has(name);
}
