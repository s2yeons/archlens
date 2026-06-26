#!/usr/bin/env node
import path from "path";
import { program } from "commander";
import chalk from "chalk";
import { runAnalysis, Report } from "@archlens/core";

program
  .name("archlens")
  .description("Analyze React/Next.js frontend architecture health")
  .version("1.0.0")
  .argument("<project-path>", "Path to the project to analyze")
  .option("--json", "Output results as JSON")
  .action(async (projectPath: string, options: { json?: boolean }) => {
    const resolvedPath = path.resolve(projectPath);

    if (!options.json) {
      console.log(chalk.cyan("Scanning project..."));
    }

    const report = await runAnalysis(resolvedPath);

    if (options.json) {
      printJson(report);
    } else {
      printReport(report);
    }
  });

program.parseAsync(process.argv).catch((err: Error) => {
  console.error(chalk.red("Error:"), err.message);
  process.exit(1);
});

function printJson(report: Report): void {
  console.log(
    JSON.stringify(
      {
        score: report.score,
        filesScanned: report.filesScanned,
        issues: report.issues,
      },
      null,
      2
    )
  );
}

function printReport(report: Report): void {
  const divider = chalk.gray("=====================");

  console.log("\n" + divider);
  console.log(chalk.bold.white("  ARCHLENS REPORT"));
  console.log(divider + "\n");

  const scoreColor =
    report.score >= 80 ? chalk.green : report.score >= 60 ? chalk.yellow : chalk.red;

  console.log(chalk.bold("Score: ") + scoreColor(`${report.score} / 100`) + "\n");

  if (report.issues.length > 0) {
    console.log(chalk.bold("Issues:"));
    for (const issue of report.issues) {
      console.log(chalk.red("  ✖ ") + issue);
    }
    console.log();
  } else {
    console.log(chalk.green("✔ No issues found.\n"));
  }

  console.log(chalk.gray(`Files scanned: ${report.filesScanned}`));
  console.log();
}
