# indie-local-tools-cli

Zero-dependency, local-first browser tools & Node.js CLI utilities for indie developers and freelancers. Everything runs 100% client-side or offline—zero server uploads, zero accounts, zero recurring subscriptions.

## Live Free Browser Apps

| Tool | What It Does | Live Web App (Free) | Offline Pro Pack ($9 Launch) |
| --- | --- | --- | --- |
| **RedactShield Studio** | Losslessly strip PNG `tEXt`/`iTXt`/`eXIf` & JPEG `APP1` EXIF metadata, pixel-destructive mosaic/blackout redaction, and secret regex scrubbing (`sk_live_`, `AKIA`, Postgres URLs, JWTs) | [redactshield.yoyokao228.workers.dev](https://redactshield.yoyokao228.workers.dev/) | [RedactShield Offline Pro](https://yoyokao.gumroad.com/l/hrrbs) |
| **SpriteFX Studio** | Procedural 2D VFX sprite-sheet generator, timeline + onion skinning, Phaser JSON & Godot 4 `SpriteFrames (.tres)` export, and 16-bit 22.05 kHz PCM WAV chiptune SFX synthesizer | [spritefx-studio.yoyokao228.workers.dev](https://spritefx-studio.yoyokao228.workers.dev/) | [SpriteFX Offline Pro](https://yoyokao.gumroad.com/l/lxdobk) |
| **PayOnce Invoice Studio** | Subscription-free local-first invoice & receipt generator with clean PDF print layout and zero-cloud client storage | [payonce-invoice.yoyokao228.workers.dev](https://payonce-invoice.yoyokao228.workers.dev/) | [PayOnce Invoice Offline Pro](https://yoyokao.gumroad.com/l/jllhp) |

### 3-in-1 Indie Studio Suite ($19 Bundle)
Get all three air-gapped offline HTML apps + batch Node.js CLI utilities together:
- **[3-in-1 Indie Studio Bundle ($19)](https://yoyokao.gumroad.com/l/kgyxn)**

---

## Included CLI Utility: `bin/redact-exif-strip.mjs`

A zero-dependency Node.js ES module that strips risky PNG chunks (`eXIf`, `tEXt`, `zTXt`, `iTXt`, `tIME`) and JPEG `APP1`–`APP15` / `COM` metadata segments directly at the binary level without re-encoding pixels.

### Usage (Node 18+)

```bash
node bin/redact-exif-strip.mjs input.png output.png
node bin/redact-exif-strip.mjs photo.jpg clean.jpg
```

If `output` is omitted, it writes `<name>.clean.<ext>` alongside the source file.

## License

MIT
