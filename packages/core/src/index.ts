import {
  scanFiles,
  analyzeFileMetrics,
  analyzeReact,
  analyzeDependencies,
} from "@archlens/analyzer";
import { applyRules } from "@archlens/rules";

export interface Report {
  errors: string[];
  warnings: string[];
  filesScanned: number;
  details: Record<string, unknown>;
}

export async function runAnalysis(projectPath: string): Promise<Report> {
  const { files, totalFiles } = scanFiles(projectPath);

  const [{ largeFiles }, { clientComponentFiles }, { cycles }] = await Promise.all([
    Promise.resolve(analyzeFileMetrics(files)),
    Promise.resolve(analyzeReact(files)),
    analyzeDependencies(projectPath),
  ]);

  const { errors, warnings } = applyRules({ cycles, largeFiles, clientComponentFiles });

  return {
    errors,
    warnings,
    filesScanned: totalFiles,
    details: {
      largeFiles,
      clientComponentFiles,
      circularDependencies: cycles,
    },
  };
}
