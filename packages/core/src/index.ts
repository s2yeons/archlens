import {
  scanFiles,
  analyzeFileMetrics,
  analyzeReact,
  analyzeDependencies,
} from "@archlens/analyzer";
import { calculateScore, generateIssues } from "@archlens/rules";

export interface Report {
  score: number;
  filesScanned: number;
  issues: string[];
  details: Record<string, unknown>;
}

export async function runAnalysis(projectPath: string): Promise<Report> {
  const { files, totalFiles } = scanFiles(projectPath);

  const [{ largeFiles }, { clientComponentFiles }, { cycles }] = await Promise.all([
    Promise.resolve(analyzeFileMetrics(files)),
    Promise.resolve(analyzeReact(files)),
    analyzeDependencies(projectPath),
  ]);

  const score = calculateScore({ cycles, largeFiles, clientComponentFiles });
  const issues = generateIssues({ cycles, largeFiles, clientComponentFiles });

  return {
    score,
    filesScanned: totalFiles,
    issues,
    details: {
      largeFiles,
      clientComponentFiles,
      circularDependencies: cycles,
    },
  };
}
