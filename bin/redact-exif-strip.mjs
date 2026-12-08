#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const RISKY_PNG = new Set(["eXIf", "tEXt", "zTXt", "iTXt", "tIME"]);
const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

export function stripPngMetadata(buf) {
  if (buf.length < 8 || !buf.subarray(0, 8).equals(PNG_SIG)) {
    throw new Error("Invalid PNG signature");
  }
  const parts = [buf.subarray(0, 8)];
  let off = 8;
  while (off + 12 <= buf.length) {
    const len = buf.readUInt32BE(off);
    const total = 12 + len;
    if (off + total > buf.length) break;
    const type = buf.subarray(off + 4, off + 8).toString("ascii");
    if (!RISKY_PNG.has(type)) {
      parts.push(buf.subarray(off, off + total));
    }
    off += total;
    if (type === "IEND") break;
  }
  return Buffer.concat(parts);
}

export function stripJpegMetadata(buf) {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) {
    throw new Error("Invalid JPEG SOI marker");
  }
  const parts = [buf.subarray(0, 2)];
  let off = 2;
  while (off + 1 < buf.length) {
    if (buf[off] !== 0xff) break;
    const marker = buf[off + 1];
    if (marker === 0xda || marker === 0xd9) {
      parts.push(buf.subarray(off));
      break;
    }
    if (marker === 0x00 || (marker >= 0xd0 && marker <= 0xd7)) {
      parts.push(buf.subarray(off, off + 2));
      off += 2;
      continue;
    }
    if (off + 4 > buf.length) break;
    const segLen = buf.readUInt16BE(off + 2);
    const total = 2 + segLen;
    if (off + total > buf.length) break;
    const isMeta = (marker >= 0xe1 && marker <= 0xef) || marker === 0xfe;
    if (!isMeta) {
      parts.push(buf.subarray(off, off + total));
    }
    off += total;
  }
  return Buffer.concat(parts);
}

const [inputPath, outputArg] = process.argv.slice(2);
if (!inputPath) {
  console.error("Usage: node bin/redact-exif-strip.mjs <input.png|jpg> [output]");
  process.exit(1);
}

const raw = fs.readFileSync(inputPath);
const ext = path.extname(inputPath).toLowerCase();
let cleaned;
if (raw.length >= 8 && raw.subarray(0, 8).equals(PNG_SIG)) {
  cleaned = stripPngMetadata(raw);
} else if (raw.length >= 2 && raw[0] === 0xff && raw[1] === 0xd8) {
  cleaned = stripJpegMetadata(raw);
} else {
  throw new Error(`Unsupported file format (${ext || "unknown"})`);
}

const outPath =
  outputArg ||
  path.join(
    path.dirname(inputPath),
    `${path.basename(inputPath, ext)}.clean${ext || ".bin"}`
  );

fs.writeFileSync(outPath, cleaned);
console.log(`Stripped ${raw.length - cleaned.length} metadata bytes -> ${outPath}`);
