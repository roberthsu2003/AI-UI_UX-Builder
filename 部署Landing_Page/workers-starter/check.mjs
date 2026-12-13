import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname } from "node:path";

function fail(message) {
  console.error(message);
  process.exit(1);
}
const config = JSON.parse(readFileSync("wrangler.jsonc", "utf8"));
if (!config.name || config.name === "replace-with-worker-name")
  fail("請在 wrangler.jsonc 填入現有的 Worker 名稱");
if (config.assets?.directory !== "./public")
  fail("請將發布資料夾設為 ./public");
const root = "public";
if (!readdirSync(root).includes("index.html") ||
    !statSync("public/index.html").isFile() ||
    !readFileSync("public/index.html", "utf8").trim())
  fail("缺少首頁或首頁空白，請檢查 public/index.html");
let count = 0;
function inspect(folder) {
  for (const entry of readdirSync(folder, {withFileTypes: true})) {
    const path = join(folder, entry.name);
    if (entry.isSymbolicLink() || /^(\.env($|\.)|\.git$|node_modules$|wrangler\.jsonc?$)/i.test(entry.name)
        || [".pem", ".key", ".p12"].includes(extname(path).toLowerCase()))
      fail("請移出不應公開的檔案或資料夾：" + path);
    if (entry.isDirectory()) inspect(path);
    else {
      count++;
      if (statSync(path).size > 25 * 1024 * 1024) fail("單檔超過 25 MiB：" + path);
    }
  }
}
inspect(root);
if (count > 20000) fail("超過免費方案的檔案數量上限");
console.log("網站檔案檢查通過，共 " + count + " 個檔案");
