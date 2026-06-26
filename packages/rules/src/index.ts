export interface AnalysisInput {
  cycles: string[][];
  largeFiles: { file: string; lines: number }[];
  clientComponentFiles: string[];
}

const CLIENT_COMPONENT_THRESHOLD = 20;

export function calculateScore(input: AnalysisInput): number {
  let score = 100;

  score -= input.cycles.length * 15;

  score -= input.largeFiles.length * 3;

  const excessiveClientFiles = Math.max(
    0,
    input.clientComponentFiles.length - CLIENT_COMPONENT_THRESHOLD
  );
  score -= excessiveClientFiles;

  return Math.max(0, score);
}

export function generateIssues(input: AnalysisInput): string[] {
  const issues: string[] = [];

  if (input.cycles.length > 0) {
    issues.push(
      `Circular dependency detected (${input.cycles.length} cycle${input.cycles.length > 1 ? "s" : ""})`
    );
  }

  if (input.largeFiles.length > 0) {
    issues.push(
      `Large components found (${input.largeFiles.length} file${input.largeFiles.length > 1 ? "s" : ""} over 500 lines)`
    );
  }

  if (input.clientComponentFiles.length > CLIENT_COMPONENT_THRESHOLD) {
    issues.push(
      `Excessive client components usage (${input.clientComponentFiles.length} files use "use client")`
    );
  }

  return issues;
}
