export interface AnalysisInput {
  cycles: string[][];
  largeFiles: { file: string; lines: number }[];
  clientComponentFiles: string[];
}

export interface RuleResult {
  errors: string[];
  warnings: string[];
}

const CLIENT_COMPONENT_THRESHOLD = 20;

export function applyRules(input: AnalysisInput): RuleResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (input.cycles.length > 0) {
    errors.push(
      `Circular dependency detected (${input.cycles.length} cycle${input.cycles.length > 1 ? "s" : ""})`
    );
  }

  if (input.largeFiles.length > 0) {
    errors.push(
      `Large components found (${input.largeFiles.length} file${input.largeFiles.length > 1 ? "s" : ""} over 500 lines)`
    );
  }

  if (input.clientComponentFiles.length > CLIENT_COMPONENT_THRESHOLD) {
    warnings.push(
      `Excessive client components usage (${input.clientComponentFiles.length} files use "use client")`
    );
  }

  return { errors, warnings };
}
