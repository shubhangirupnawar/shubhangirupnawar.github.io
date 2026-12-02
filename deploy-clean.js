import { execSync } from "child_process";
import path from "path";
import fs from "fs";

const distDir = path.resolve("dist");
const gitDir = path.join(distDir, ".git");

console.log("Preparing clean deployment to GitHub Pages...");

if (fs.existsSync(gitDir)) {
  fs.rmSync(gitDir, { recursive: true, force: true });
}

try {
  execSync("git init", { cwd: distDir, stdio: "inherit" });
  execSync("git checkout -b gh-pages", { cwd: distDir, stdio: "inherit" });
  execSync("git add -A", { cwd: distDir, stdio: "inherit" });
  execSync('git commit -m "Deploy updated resume and website"', { cwd: distDir, stdio: "inherit" });
  execSync("git remote add origin https://github.com/shubhangirupnawar/shubhangirupnawar.github.io.git", { cwd: distDir, stdio: "inherit" });
  execSync("git push origin gh-pages --force", { cwd: distDir, stdio: "inherit" });
  console.log("Successfully published to https://shubhangirupnawar.github.io/ !");
} catch (err) {
  console.error("Deployment failed:", err);
  process.exit(1);
}
