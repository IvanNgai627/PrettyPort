# PrettyPort PP v1.0

A makeup dictionary and cosmetic box for boyfriends — and a place for girls to
share their makeup. Temporary name; icon is a placeholder "PP" monogram.

**Pages** (bottom tab bar): Box · Dictionary · Feed (centre) · Brands ·
Colours · Profile

- **Box** — a big Girlfriend's cosmetic box with a small Boyfriend box beside
  it. Add what she actually owns/bought (brand, type, shade, photo, note).
- **Dictionary** — 24 makeup types in plain words: what it is, what it's for,
  how to use it, and the result. Search + category filter.
- **Feed** — Instagram-like posts of everyday makeup looks. Default optional
  rows (Foundation / Eyeliner / Lips / Others), unlimited extra Others rows,
  brand picker per row, and a "Share brands used" button.
- **Brands** — 18 brands with a country flag on each monogram tile. Brand →
  products → product detail (illustration left, description right) with shade
  chips (Cold 1, Warm 2, Neutral…). Illustrations are drawn for PrettyPort,
  not product photos; shade names are typical examples, not verified ranges.
- **Colours** — colour board with numbers: foundation undertones
  (Cold/Warm/Neutral/Olive × depth 1–6), lip, blush and eyeshadow colours.
- **Profile** — local profile (only name required), QR code + copyable text
  code encoding the profile and cosmetic box, camera scan (with paste-code
  fallback), friends, and JSON export/import backup.

## Local-only limits (v1)

- Account, box, posts and friends live in this phone's browser storage only.
  There is no cloud account or sync yet — that is phase two (Supabase, like
  Certport). Export a backup before changing phone.
- The feed is therefore personal in v1; sharing with other girls happens
  through the Profile QR code / text code.
- QR codes have a size limit: a very large box may not fit one QR code, in
  which case the app says so and offers the text code. Photos are not put in
  the QR code.
- Camera scanning needs HTTPS (GitHub Pages provides it) and a real phone
  test. On iPhone the permission prompt shows the `github.io` address until
  a custom domain exists.

## Files

- `index.html` — the whole app (inline CSS/JS; QR libraries from CDN with
  text-code fallbacks)
- `manifest.webmanifest`, `sw.js` — installable PWA, cache-first app shell
- `icon.svg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` —
  placeholder PP icons (final icon to be designed later)

All paths are relative, so it works from a GitHub Pages project subpath
(e.g. `/PrettyPort/`).
