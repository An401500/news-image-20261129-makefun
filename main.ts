// news-image-20261129 — copies the front-page image to the output directory.
//
// The image itself is the entry: a 1024x1024 newspaper front page summing up
// Sunday 29 November 2026, drawn in design.html and rendered to entry.png.
// This program only validates that entry.png is a whole, well-formed PNG
// and copies it byte for byte to $MAKEFUN_OUTPUT_DIR (default /output).
// Standard library only. No network, no timestamps, no randomness, so both
// runs produce identical bytes.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

// Cap the entry size at 1 MiB: a front-page image at 1024x1024 should be
// well under this, and refusing an oversized file keeps a bad render or an
// accidental replacement from ever reaching the output directory.
const MAX_ENTRY_BYTES = 1_048_576;

// CRC-32 (IEEE 802.3, polynomial 0xEDB88320), built once at startup.
const CRC_TABLE: Uint32Array = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf: Buffer): number {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function fail(message: string): never {
  throw new Error(`entry.png validation failed: ${message}`);
}

// Validate the PNG chunk by chunk and return its width and height.
function validatePng(data: Buffer): { width: number; height: number } {
  if (data.length < 8 || !data.subarray(0, 8).equals(PNG_SIGNATURE)) {
    fail("missing 8-byte PNG signature");
  }
  let offset = 8;
  let first = true;
  let seenIend = false;
  while (offset < data.length) {
    if (offset + 8 > data.length) {
      fail(`truncated chunk header at offset ${offset}`);
    }
    const length = data.readUInt32BE(offset);
    const type = data.subarray(offset + 4, offset + 8).toString("latin1");
    const chunkEnd = offset + 12 + length;
    if (chunkEnd > data.length) {
      fail(`chunk ${type} overruns the file`);
    }
    const storedCrc = data.readUInt32BE(offset + 8 + length);
    const actualCrc = crc32(data.subarray(offset + 4, offset + 8 + length));
    if (storedCrc !== actualCrc) {
      fail(`chunk ${type} has a bad CRC-32`);
    }
    if (first) {
      if (type !== "IHDR" || length !== 13) {
        fail("first chunk must be a 13-byte IHDR");
      }
      const width = data.readUInt32BE(offset + 8);
      const height = data.readUInt32BE(offset + 12);
      const bitDepth = data[offset + 16];
      const colorType = data[offset + 17];
      if (width !== 1024 || height !== 1024) {
        fail(`expected 1024x1024, got ${width}x${height}`);
      }
      if (bitDepth !== 8) {
        fail(`expected 8-bit samples, got ${bitDepth}`);
      }
      if (colorType !== 2 && colorType !== 6) {
        fail(`expected RGB or RGBA (colour type 2 or 6), got ${colorType}`);
      }
      first = false;
    }
    if (type === "IEND") {
      if (length !== 0) {
        fail("IEND chunk must be empty");
      }
      if (chunkEnd !== data.length) {
        fail("trailing bytes after IEND");
      }
      seenIend = true;
    }
    offset = chunkEnd;
  }
  if (first) {
    fail("no IHDR chunk found");
  }
  if (!seenIend) {
    fail("no IEND chunk found");
  }
  if (offset !== data.length) {
    fail("chunk lengths do not exactly consume the file");
  }
  return { width: 1024, height: 1024 };
}

function sha256Hex(data: Buffer): string {
  return createHash("sha256").update(data).digest("hex");
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const sourcePath = join(here, "entry.png");
  const source = readFileSync(sourcePath);
  if (source.length > MAX_ENTRY_BYTES) {
    fail(
      `entry.png is ${source.length} bytes, over the ${MAX_ENTRY_BYTES}-byte limit`,
    );
  }
  const { width, height } = validatePng(source);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.png");
  copyFileSync(sourcePath, outPath);

  const written = readFileSync(outPath);
  if (written.length !== source.length) {
    fail(`output length ${written.length} differs from source ${source.length}`);
  }
  if (!written.equals(source)) {
    fail("output bytes differ from entry.png");
  }
  const hash = sha256Hex(written);
  if (sha256Hex(source) !== hash) {
    fail("SHA-256 mismatch between source and output");
  }
  const size = statSync(outPath).size;
  console.log(`entry.png: ${width}x${height} PNG, ${size} bytes`);
  console.log(`sha256: ${hash}`);
  console.log(`wrote ${outPath}`);
}

main();
