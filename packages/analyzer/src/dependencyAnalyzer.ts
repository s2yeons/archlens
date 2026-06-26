import madge from "madge";

export interface DependencyResult {
  cycles: string[][];
}

export async function analyzeDependencies(projectPath: string): Promise<DependencyResult> {
  try {
    const result = await madge(projectPath, {
      fileExtensions: ["ts", "tsx", "js", "jsx"],
      excludeRegExp: [/node_modules/, /\.next/, /dist/, /build/],
    });

    const cycles = result.circular();
    return { cycles };
  } catch {
    // If madge fails (e.g. no resolvable files), return empty
    return { cycles: [] };
  }
}
