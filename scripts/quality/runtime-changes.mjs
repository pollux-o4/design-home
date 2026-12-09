// Prints `browser=true|false` for CI: browser suites run unless every changed path is non-runtime.
// Unknown or missing bases run everything; learning documents under design-home-library stay runtime.
import { execFileSync } from "node:child_process";

const nonRuntime = [/^docs\//u, /^[^/]+\.md$/u, /^\.github\/dependabot\.yml$/u];

export function needsBrowser(paths) {
  return paths.length === 0 || paths.some((path) => !nonRuntime.some((rule) => rule.test(path)));
}

function changedPaths(base) {
  if (!base || /^0+$/u.test(base)) return [];
  try {
    return execFileSync("git", ["diff", "--name-only", `${base}...HEAD`], { encoding: "utf8" })
      .split("\n")
      .filter(Boolean);
  } catch {
    return [];
  }
}

if (import.meta.main) console.log(`browser=${needsBrowser(changedPaths(process.argv[2]))}`);
