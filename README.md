# Indie Local Tools CLI (`indie-local-tools-cli`)

Zero-dependency local browser & Node.js utilities for solo developers and indie game makers — no accounts, no cloud uploads, no recurring SaaS subscriptions.

## Live Free Interactive Web Studios (Zero Signup)

Try every tool right in your browser with 0 server uploads:

| Tool | What It Does Free Online | Pro Offline `.zip` (`$9` one-time) |
| --- | --- | --- |
| **[PayOnce Invoice](https://payonce-invoice.yoyokao228.workers.dev)** | Multi-currency A4 PDF invoices, ISO QR payment code, handwritten signature pad & CSV ledger | White-label air-gapped HTML app + 5 legal contracts ([Gumroad](https://yoyokao.gumroad.com/l/jllhp)) |
| **[RedactShield](https://redactshield.yoyokao228.workers.dev)** | Pixel-destructive image blur/blackout, binary PNG/JPEG EXIF stripper & log secret sanitizer | Zero-watermark desktop studio + batch folder CLI ([Gumroad](https://yoyokao.gumroad.com/l/hrrbs)) |
| **[SpriteFX](https://spritefx-studio.yoyokao228.workers.dev)** | Procedural pixel VFX sprite sheets (`16px`/`24px`), Phaser JSON atlas & 16-bit PCM chiptune `.wav` | `32px`–`64px` HD sheets, 1-click Godot 4 `.tres` & 14-SFX batch CLI ([Gumroad](https://yoyokao.gumroad.com/l/lxdobk)) |

> **Early Launch Codes:** Use **`FIRST3FREE`** (first 3 users get 100% free access on Gumroad) or get all 3 Pro bundles for **`$14`** (48% off) with code [**`BUNDLE14`**](https://yoyokao.gumroad.com/l/kgyxn/BUNDLE14).

---

## Included CLI Utility: `bin/redact-exif-strip.mjs`

A zero-dependency Node.js ES module that strips risky PNG chunks (`eXIf`, `tEXt`, `zTXt`, `iTXt`, `tIME`) and JPEG `APP1`–`APP15` / `COM` metadata segments directly at the binary level without re-encoding pixels.

### Usage (Node 18+)

```bash
node bin/redact-exif-strip.mjs input.png output.png
node bin/redact-exif-strip.mjs photo.jpg clean.jpg
```

If `output` is omitted, it writes `<name>.clean.<ext>` alongside the source file.

## Quick CLI Companion Tools (MIT)

Want Cloudflare Workers + Supabase Postgres security linting too? Run:

```bash
npx github:yoyokao228-source/edgekit-audit
```

Or check live HTTPS headers, `/llms.txt`, and Postgres 17 RLS policies via [EdgeKit (22 Rules + Remote MCP)](https://self-sustaining-ai-core.yoyokao228.workers.dev/tools/config-auditor).

## License

MIT
