// Create a double-clickable copy for local review.
import { build } from "vite";
import { readFileSync, writeFileSync } from "node:fs";
const result = await build({
  build: {
    assetsInlineLimit: 10000000,
    write: false,
    rollupOptions: { output: { codeSplitting: false } },
  },
});
const files = (Array.isArray(result) ? result[0] : result).output;
const js = files.filter((f) => f.type === "chunk");
if (js.length !== 1) throw Error("Expected a single bundle");
const css = files.find((f) => f.fileName.endsWith(".css")).source;
const data = (file, mime) =>
  "data:" +
  mime +
  ";base64," +
  readFileSync("public/" + file).toString("base64");
let html = readFileSync("index.html", "utf8")
  .replace("</head>", () => "<style>" + css + "</style></head>")
  .replace(
    /<script.*?<\/script>/,
    () =>
      '<script type="module">' +
      js[0].code.replaceAll("</script", "<\\/script") +
      "</script>",
  );
for (const [file, mime] of [
  ["portrait.png", "image/png"],
  ["mark.svg", "image/svg+xml"],
  ["Swapnil_Motghare.pdf", "application/pdf"],
])
  if (html.includes("./" + file))
    html = html.replaceAll("./" + file, data(file, mime));
writeFileSync("Preview.html", html);
