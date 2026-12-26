// Builds a static copy of the site into ./out for HTML-only hosting.
// Static export can't include server routes, so the build runs on a temporary
// copy of the project without app/api. Source files and .next are not touched.
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, readdirSync, rmSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const tmp = path.join(root, ".static-build"); // inside root, so node_modules resolves
const out = path.join(root, "out");
const skip = new Set(
  ["node_modules", ".next", ".git", "out", ".static-build", "package-lock.json", "app/api"]
    .map((p) => path.join(root, p))
);

rmSync(tmp, { recursive: true, force: true });
try {
  // Copy entry by entry: cpSync can't copy a folder into its own subfolder.
  for (const name of readdirSync(root)) {
    const src = path.join(root, name);
    if (!skip.has(src)) {
      cpSync(src, path.join(tmp, name), { recursive: true, filter: (s) => !skip.has(s) });
    }
  }

  const next = path.join(root, "node_modules", "next", "dist", "bin", "next");
  const { status } = spawnSync(process.execPath, [next, "build"], {
    cwd: tmp,
    stdio: "inherit",
    env: { ...process.env, STATIC_EXPORT: "true" },
  });

  if (status === 0 && existsSync(path.join(tmp, "out"))) {
    rmSync(out, { recursive: true, force: true });
    cpSync(path.join(tmp, "out"), out, { recursive: true });
    console.log("\nStatic site created in ./out");
  } else {
    process.exitCode = status || 1;
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
