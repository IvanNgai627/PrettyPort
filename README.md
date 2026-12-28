# PrettyPort PP v1.1

A makeup dictionary and cosmetic box for boyfriends — and a place for girls to
share their makeup. Temporary name; icon is a placeholder "PP" monogram.
Full English.

**Pages** (bottom tab bar): Box · Dictionary · Feed (centre) · Brands ·
Colours · Profile

- **Box** — a vanity organiser with clear shelves (Base & cheeks · Eyes ·
  Lips · Skincare · Other) and drawers, where everything she actually
  owns/bought stands visibly: her photo if uploaded, otherwise a drawn
  product shape by type, with name and shade under each item. (The small
  boyfriend box was removed in v1.1; any items saved in it move onto the
  shelves automatically — nothing is lost.)
- **Dictionary** — 24 makeup types in plain words: what it is, what it's for,
  how to use it, and the result. Search + category filter.
- **Feed** — Instagram-like posts of everyday makeup looks. Default optional
  rows (Foundation / Eyeliner / Lips / Others), unlimited extra Others rows,
  brand picker per row, and a "Share brands used" button.
- **Brands** — 18 brands with their real logo and a small country flag on
  each logo. Brand → products → product detail (illustration left,
  description right) with shade chips (Cold 1, Warm 2, Neutral…).
  Illustrations are drawn for PrettyPort, not product photos; shade names are
  typical examples, not verified ranges.
- **Colours** — colour board with numbers: foundation undertones
  (Cold/Warm/Neutral/Olive × depth 1–6), lip, blush and eyeshadow colours.
- **Profile** — local profile (only name required), QR code + copyable text
  code encoding the profile and cosmetic box, camera scan (with paste-code
  fallback), friends, and JSON export/import backup.

## Brand logos

Logos in `brands/` are the brands' own trademarks, downloaded from the
public web on 2026-12-28 and shown only for nominative brand identification
in this prototype. Each tile falls back to a letter monogram if a logo file
fails to load. Sources:

- Chanel — `brands/chanel.png`, from https://cdn.freepngclipart.com/logo/43003-logo-fashion-design-chanel-free-hd-image.png (image: https://cdn.freepngclipart.com/logo/43003-logo-fashion-design-chanel-free-hd-image.png)
- Dior — `brands/dior.png`, from https://seeklogo.com/vector-logo/320545/ksubi (image: https://seeklogo.com/images/D/Dior-logo-DCBB4CC069-seeklogo.com.png)
- Louis Vuitton — `brands/louis-vuitton.png`, from https://ispag.org/lv-logo-svg/ (image: https://smashbooth.net/wp-content/uploads/2015/07/2000px-Louis_Vuitton_Logo.svg_.png)
- Make Up For Ever — `brands/make-up-for-ever.png`, from https://beauty-bloom.net/shop/make-up-for-ever-artist-color-pencil-set/ (image: https://beauty-bloom.net/wp-content/uploads/2026/01/make-up-for-ever-logo-png_seeklogo-272316.png)
- YSL Beauty — `brands/ysl-beauty.png`, from https://famousi.com/brands-creators/ (image: https://famousi.com/wp-content/uploads/2025/04/Progetto-senza-titolo-2025-04-24T115849.360-1-750x750.png)
- Lancôme — `brands/lancome.png`, from https://www.lancome.de/beauty-tipps/make-up.html (image: https://www.lancome.de/dw/image/v2/AAQP_PRD/on/demandware.static/-/Sites-lancome-de-Library/de_DE/dwc0d61c55/images/logo.png)
- MAC — `brands/mac.png`, from https://www.moonsift.com/christmas-wishlist (image: https://framerusercontent.com/images/PMZHYdRUOYs6cRHMzq19mbu7oaI.png?width=3250&height=674)
- NARS — `brands/nars.png`, from https://www.rakuten.com/labor-day-sale/store/narscosmetics (image: https://static.rakuten.com/img/store/10632/narscosmetics-logo-fullcolor-10632@4x.png)
- Estée Lauder — `brands/estee-lauder.png`, from https://logodix.com/logos/1183432 (image: https://logodix.com/logo/1183296.png)
- Clinique — `brands/clinique.png`, from https://seeklogo.com/vector-logo/31466/clinique (image: https://images.seeklogo.com/logo-png/3/1/clinique-logo-png_seeklogo-31466.png)
- Shiseido — `brands/shiseido.png`, from https://logodix.com/shiseido (image: https://logodix.com/logo/1354731.png)
- SK-II — `brands/sk-ii.png`, from https://brandlogos.net/sk-ii-logo-vector-106959.html (image: https://brandlogos.net/wp-content/uploads/2025/03/sk-ii-logo_brandlogos.net_nscu8.png)
- Canmake — `brands/canmake.png`, from https://www.musinsa.com/content/1491300179556090683?fbclid=fbclid (image: https://image.msscdn.net/mfile_s01/_brand/free_medium/canmake.png?1780049913196)
- Rom&nd — `brands/romand.png`, from https://goodvibesummer.shop/products/christmas-collection (image: https://goodvibesummer.shop/cdn/shop/files/2017_romand_logo_color_final.png?v=1752059375)
- Etude — `brands/etude.png`, from https://mf-bbc-ch.com/page/7/ (image: https://mf-bbc-ch.com/wp-content/uploads/2023/04/etudehouse-logo.jpg)
- 3CE — `brands/3ce.png`, from https://brandwiki.lazada.co.id/3ce/ (image: https://img.lazcdn.com/us/product_brand_manager_img/a1f1716aee3e4606c8d185149fcaf8b2.png)
- Charlotte Tilbury — `brands/charlotte-tilbury.png`, from https://www.3sixtywraps.uk/ (image: https://www.3sixtywraps.uk/wp-content/uploads/2024/08/Website_Charlotte-Tilbury.png)
- Rare Beauty — `brands/rare-beauty.png`, from https://www.saubhaya.com/best-vegan-makeup-brands-australia/ (image: https://1000logos.net/wp-content/uploads/2023/09/Rare-Beauty-Logo.png)

## Local-only limits

- Account, box, posts and friends live in this phone's browser storage only.
  There is no cloud account or sync yet — that is phase two (Supabase, like
  Certport). Export a backup before changing phone.
- The feed is therefore personal for now; sharing with other girls happens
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
- `brands/*.png` — 18 brand logos (280×160, ~210KB total)
- `manifest.webmanifest`, `sw.js` — installable PWA, cache-first app shell
- `icon.svg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` —
  placeholder PP icons (final icon to be designed later)

All paths are relative, so it works from a GitHub Pages project subpath
(e.g. `/PrettyPort/`).
