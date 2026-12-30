const fs = require("fs");
const d = JSON.parse(
  fs.readFileSync(
    "C:/Users/samee/.cursor/projects/c-Users-samee-sameer-portfolio/agent-tools/552646eb-866e-40d8-8ecb-58f2320325e4.txt",
    "utf8"
  )
);
const paths = d.tree.filter((t) => t.type === "blob").map((t) => t.path);
const keys = ["loader", "greet", "intro", "preload", "hello", "splash", "project", "footer", "contact", "motion", "three"];
for (const k of keys) {
  const hits = paths.filter((x) => x.toLowerCase().includes(k));
  console.log("==", k, hits.length);
  hits.slice(0, 30).forEach((h) => console.log(h));
}
console.log("--- src sample");
paths
  .filter((p) => p.startsWith("src/"))
  .slice(0, 120)
  .forEach((p) => console.log(p));
