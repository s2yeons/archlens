import fs from "fs";

export interface ReactAnalysisResult {
  clientComponentCount: number;
  clientComponentFiles: string[];
}

export function analyzeReact(files: string[]): ReactAnalysisResult {
  const clientComponentFiles: string[] = [];

  for (const file of files) {
    if (hasUseClient(file)) {
      clientComponentFiles.push(file);
    }
  }

  return {
    clientComponentCount: clientComponentFiles.length,
    clientComponentFiles,
  };
}

function hasUseClient(filePath: string): boolean {
  try {
    const content = fs.readFileSync(filePath, "utf-8");
    // Only check first 5 lines — "use client" must appear at the top
    const firstLines = content.split("\n").slice(0, 5).join("\n");
    return firstLines.includes('"use client"') || firstLines.includes("'use client'");
  } catch {
    return false;
  }
}
