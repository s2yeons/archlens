import fs from "fs";

export interface LargeFile {
  file: string;
  lines: number;
}

export interface FileMetricsResult {
  largeFiles: LargeFile[];
}

const LARGE_FILE_THRESHOLD = 500;

export function analyzeFileMetrics(files: string[]): FileMetricsResult {
  const largeFiles: LargeFile[] = [];

  for (const file of files) {
    const lines = countLines(file);
    if (lines > LARGE_FILE_THRESHOLD) {
      largeFiles.push({ file, lines });
    }
  }

  return { largeFiles };
}

function countLines(filePath: string): number {
  try {
    const content = fs.readFileSync(filePath, "utf-8");
    return content.split("\n").length;
  } catch {
    return 0;
  }
}
