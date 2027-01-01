# PrettyPort PP v2.7

Your cosmetic box, a plain-words makeup dictionary, a big brand directory
with real product photos, and a feed for everyday makeup looks. For girls
and boys — anyone who uses makeup can download and use it. Temporary name;
icon is a placeholder "PP" monogram. Full English.

**v2.7** — profile-card decorations: up to 10 (was 4), each drag-movable
anywhere on the card (positions saved as tiny text in the existing
card_ribbon field / QR code; old designs migrate), with a **My makeup**
sticker picker over all 2,723 catalogue product photos (search, all
brands, from-your-box, popular). Long explanations hide behind
**More details** buttons (short line first). Colour detail: tap the big
swatch for a full-screen colour to compare with skin, tap again to return.
Box also gains **Things I am interested in**: a dashed ghost shelf under
the vanity for makeup not owned yet, photos semi-transparent (~55%).
Add via Add interested (same Brand → Type → Product → Shade database
picker, or manual) or the "I'm interested" button on a brand product;
tap an item for "I bought it" (moves to the owned shelf at full colour),
edit shade/note, or remove. Owned/interested counts are separate
everywhere (Box, profile, QR/friend/cloud shared box, where interested
items stay transparent and labelled). No Supabase schema change:
box_items has no status column, so cloud sync encodes interested as a
hidden marker prefix in the existing note column, stripped on pull and
friend view (user note text preserved, marker never shown); row-first
sync (v2.6) unchanged.

**Pages** (bottom tab bar): Box · Dictionary · Feed (centre) · Brands ·
Colours · Profile

- **Box** — your vanity organiser with clear shelves (Base & cheeks ·
  Eyes · Lips · Skincare · Other) and drawers. Products stand on the
  shelf like real life: transparent cutout photos (no white background,
  no tile, soft shadow, baseline aligned) and NO name underneath —
  tap a product to see its name, brand and shade. Adding is a database
  selection, never a web search: Brand (searchable, logo + flag) →
  Type (only types that brand really has in our database, with counts)
  → Product (every product of that brand + type, cutout photos) →
  Shade → shelf. "Can't find it? Add manually" is a small fallback with
  optional own photo. Existing items without a photo get the same
  database picker from their detail page.
- **Dictionary** — 24 makeup types in plain words, each with a real example
  product cutout photo beside it (e.g. Moisturiser → SK-II SKINPOWER Advanced
  Cream; tap the example to open that product): what it is, what it's for,
  how to use it, and the result. Search + category filter. False Lashes shows
  the closest database match, labelled honestly (no strip lashes yet).
- **Feed** — Instagram-like posts of everyday makeup looks. Default optional
  rows (Foundation / Eyeliner / Lips / Others), unlimited extra Others rows,
  brand picker per row (all 91 brands), and a "Share post link" button: sharing a cloud post sends a link (?post=<id>) that opens PrettyPort straight to that post in the other person's app, following the post visibility (public / friends / private). On-phone-only posts share as text with a note that there is no link yet.
- **Brands** — 91 brands from 12 countries (United States 17, Japan 14,
  South Korea 13, France 12, China 14, Italy 4, United Kingdom 4,
  Taiwan 3, Thailand 3, Germany 3, Australia 2, Canada 2), search +
  country filter chips, real logo + country flag on each tile, and a
  database-depth label per brand: "Full range" (Canmake 83 — complete
  Hong Kong range; Majolica Majorca 27; Moonshot 12; Louis Vuitton 12 —
  complete La Beauté makeup line; Glossier 32 and Rhode 18 — complete
  current makeup + hero skincare lines), "Expanded range" (every other
  brand except Uhue), or "Popular products" (Uhue 5 only — brand ceased
  operations in 2025). 2,723 products total. Brand → products → detail with the
  cutout product photo on the left and description on the right, plus
  shade names where known.
- **Colours** — colour board with numbers: foundation undertones
  (Cold/Warm/Neutral/Olive × depth 1–6), lip, blush and eyeshadow colours.
- **Profile** — a shareable, decoratable profile card (only name required;
  optional username, title, bio and photo hide cleanly when blank) with
  avatar, product/brand/shelf stats, a mini shelf of your top products and
  the QR code on the card. Decorate it: 10 background themes (pearl, blush,
  lavender, mint, sky, peach, butter, sunset, rosewood, black luxe), ribbon
  choices (none, bow, ribbon banner, lace edge, sparkle), frame styles and
  accent colours, with live preview. Download or share the card as an image.
  The design travels inside the QR/text code (tiny theme/ribbon/frame/accent
  ids), so a friend who scans sees your card exactly as decorated; scanned
  friends and saved friends show their decorated card too. Camera scan (with
  paste-code fallback), friends, JSON export/import backup (design and
  appearance included), and a "Check for updates" button.
- **Settings** (gear, top-right) — appearance: Light (classic white) / Dark /
  follow System, plus six app-background tints (white, blush, cream,
  lavender, mint, sky; deep versions in dark mode). Dark mode covers every
  page — vanity shelves become deep glass, product cutouts keep popping with
  no white boxes, brand logos sit on soft light chips so dark lettering stays
  readable, and the QR code stays on white so it always scans. The choice
  persists on the phone (and in backups); default is light. Settings also
  houses the Opening animation toggle, Check for updates and
  export/import.

**v2.3** — Dictionary example photos: every one of the 24 types shows a real
recognisable hero product cutout beside the words (photo left, text right,
caption "Example: brand + product", tap opens that product; brand packs
lazy-load as entries near the screen, fixed size so no layout jump).
Profile-card decorations expanded to 24 options — bow, ribbon banner, lace,
sparkle, lipstick, kiss mark, Y2K stars, heart, pearl, flower, butterfly,
cherry, crown, gem, cloud, moon, cat ears, paw, perfume, mirror, plus 4 real
product cutout stickers (MAC lipstick, Rom&nd tint, MUFE foundation, Rare
Beauty blush) — pick up to 4 at once (x/4 counter, 5th blocked with a toast,
auto-arranged in card corners, live preview). Stored as a comma list in the
existing card_ribbon field, so local/cloud/QR/friend view/downloaded card
image all carry them and old single values keep working.

**v2.2** — Certport-style quick tutorial (9 steps: box, add Brand>Type>Product>Shade, dictionary, brands+flags, colours, feed, friends/QR, decorate + private-by-default sharing; progress dots, Back/Next/Skip, replay in Settings gear; shows once per account on first login — including first login after this update — or once on a brand-new install, never nags returning signed-out users) and feed share links: cloud posts share a ?post=<id> deep link (navigator.share with url, copy-link fallback) that boots to Feed, skips the splash, and opens the single post respecting RLS visibility; signed-out visitors are prompted to log in and returned to the post (pending id preserved); invalid/deleted/friends-only/private posts get an honest message.

**v2.1** — Certport-style opening animation. A full-screen splash
  paints immediately on cold open: the PP ring arc draws (0.65s), a
  pink sparkle pops, then "PrettyPort — Your makeup, understood"
  rises; total about 1–1.5s, cross-fade/scale out into the rendered
  app (no blank/blink frame). Once per session only, tap/click/key
  to skip, respects prefers-reduced-motion, hard cap removes it if
  boot is slow, and it never delays data loading (app renders and
  syncs underneath). Email-confirmation/auth landings skip it.
  Background follows appearance (white in light, deep tint in dark).
  Settings (gear) has an Opening animation toggle, on by default.
  Accounts, box, feed and dark mode unchanged. Upload set:
  index.html, sw.js, README.md (root files only).

**v2.0** — cloud accounts (Supabase project PrettyPort, Singapore; separate
  from Certport). Optional email/password account with email confirmation
  (only name required, username optional-but-unique), session persisted,
  forgot/change password, delete account. First login offers one-tap
  upload of the on-phone profile + box (merge, dedupe, never wipes local
  data); profile incl. card decoration and box add/edit-photo/delete sync
  after that, and deletions on another phone propagate. Sharing is private
  by default: "Share my profile card" (findable by username) and "Share my
  box" toggles in Profile. Friends by exact username: request / accept /
  decline / block / remove, view friend card + box when shared. Feed:
  signed-in posts go to the cloud (photo compressed on-phone to
  <=1200px/~200KB, caption, Foundation/Eyeliner/Lips/Others rows,
  friends/public/private visibility), friends+public feed loads with
  likes; signed-out feed stays on-phone and is labelled as such. Uploaded
  photos use a private bucket with signed URLs and a 30 MB/user quota
  meter in Profile; catalogue cutouts stay in the GitHub photo packs,
  stored once for everyone. Privacy & terms sheet in Profile. Local-only
  mode, examples and QR phone-to-phone sharing are unchanged. App talks to
  Supabase over REST with the publishable key only (row-level security
  protects data; no secret key in the app). Upload set: index.html,
  sw.js, README.md (root files only; catalogue/photos unchanged).

**v1.9** — profile card + settings/dark mode. The profile is now a
  shareable card in the Certport QR-card spirit: avatar/initial, name,
  optional username/title/bio (blank fields hide), member-since for new
  profiles, products/brands/shelves stats, a mini shelf of top product
  cutouts, and the QR code on the card itself. Decorate editor with live
  preview: 10 background themes, ribbon (none/bow/banner/lace/sparkle),
  frame (none/fine/double/stitched/gold) and accent colour; design saved in
  profile.decor, included in export/import, and packed into the QR payload
  as a compact 4-id array so scanning friends see the decorated card
  (old codes without it decode with the default design). Download/share the
  card as a 1080×1350 canvas image including decorations, mini shelf and QR.
  Plus a top-right gear opening Settings: Light / Dark / System appearance
  and six app-background tints, persisted (localStorage + backup), default
  light; dark mode restyles every page (deep-glass shelves, dark product
  panels, readable logos, white QR) with a pre-paint script so there is no
  flash. Settings also houses Check for updates and export/import; the
  Profile-page paths still work. No product changes — still 89 brands,
  2,649 products. Upload set: index.html, catalogue.js, sw.js, README.md
  (root files only).

**v1.8.1** — stale photo-chunk cache fix. Expanded-brand thumbnails
  (e.g. MAC) could stay blank because an older service worker served a
  cached unversioned photos/<brand>.js cache-first (ignoreSearch). Now
  every chunk URL is versioned with the app version
  (photos/<brand>.js?v=1.8.1, retries add &r=<attempt>), the service
  worker matches chunk URLs exactly and purges all older caches on
  activate (cache prettyport-v1.8.1). No product/photo changes —
  still 89 brands, 2,649 products. Upload set: index.html,
  catalogue.js, sw.js, README.md (root files only).

**v1.8** — all-product database, batch 3 (final expansion — every
  remaining "Popular products" brand): +1,066 products (1,583 → 2,649),
  official sources first, every photo a transparent cutout,
  contact-sheet checked. US prestige: MAC 32, Estée Lauder 32,
  Clinique 33, Benefit 30, NARS 34, Charlotte Tilbury 34, Pat McGrath
  Labs 29, Urban Decay 29, Too Faced 29, Tarte 31. US modern/drugstore:
  Rare Beauty 34, Fenty Beauty 32, Glossier 32 ("Full range"), Milk
  Makeup 32, Rhode 18 ("Full range" — entire current line), NYX 32,
  e.l.f. 32, Revlon 32, L'Oréal Paris 32, Maybelline topped up to 34.
  Europe/Canada: Bourjois 34, Kiko Milano 34, Artdeco 34, Catrice 34,
  Essence 34, Rimmel 34, Barry M 34, Revolution 31, Lise Watier 34
  (all official sources). Asia-Pacific: 1028 32, heme 32, Solone 32,
  Mistine 32, Cathy Doll 32, 4U2 32, Australis 32, Natio 32. All
  batch-3 brands except Glossier/Rhode are "Expanded range"
  (comprehensive makeup + hero skincare, not literally every
  SKU/refill/limited edition — most of these ranges run far past 34
  SKUs). Uhue (5) is now the only "Popular products" brand, because it
  ceased operations in 2025. Where official stores were bot-blocked
  (MAC/Estée Lauder/Clinique/Benefit/Too Faced/Urban Decay/Pat McGrath,
  NYX/e.l.f./L'Oréal Paris/Maybelline, heme/Mistine/Cathy Doll/4U2/
  Natio), authorised retailer pack shots (Ulta/Sephora/Cosmed/
  Eveandboy/YesStyle/Myer) were used and recorded per product in
  catalogue-src/expand-v18-a.json, expand-v18-b.json, expand-v18-c.json,
  expand-v18-d.json. Upload set: index.html, catalogue.js, sw.js,
  README.md + 37 changed photos/*.js chunks.

**v1.7** — all-product database, batch 2 (China + France/luxury):
  +602 products (981 → 1,583), official sources first, every photo a
  transparent cutout, contact-sheet checked. China: Florasis 32,
  Perfect Diary 32, Colorkey 23, Into You 32, Girlcult 32, Joocyee 32,
  Carslan 28, Zeesea 30, Pink Bear 23, Uhue 5 (brand ceased operations
  in 2025, so only 3 verifiable additions — stays "Popular products"),
  Marie Dalgar 28, Judydoll topped up to 36. France/luxury: Chanel 33,
  Dior 33, YSL Beauty 32, Lancôme 33, Guerlain 29, Givenchy 30,
  Clarins 30, Make Up For Ever 29, Louis Vuitton 12 ("Full range" —
  complete current La Beauté makeup line, refills/cases/tools excluded),
  Hermès Beauty 25, Gucci Beauty 26, Armani Beauty 27, Valentino
  Beauty 22. All other batch-2 brands are "Expanded range"
  (comprehensive makeup + hero skincare, not literally every
  SKU/refill/limited edition). Where official stores were unreachable
  or blocked (e.g. Chanel/Dior/Guerlain/Givenchy/Gucci/Make Up For Ever
  image CDNs return 403; Perfect Diary/Girlcult/Colorkey/Zeesea/Pink
  Bear/Marie Dalgar have no usable official English store), authorised
  retailer pack shots were used and recorded per product in
  catalogue-src/expand-v17-c1.json, expand-v17-c2.json,
  expand-v17-f1.json, expand-v17-f2.json. Upload set: index.html,
  catalogue.js, sw.js, README.md + 25 changed photos/*.js chunks.

**v1.6** — all-product database, batch 1 (Japan + Korea), without
  exploding the download. (1) Architecture split: catalogue.js is now
  text + brand logos only (~0.60 MB, ~0.28 MB gzipped; initial download
  with index.html ~0.32 MB gzipped). Product cutout photos live in
  per-brand chunks photos/<brand-slug>.js (89 files), loaded lazily only
  when that brand is viewed (shelf, brand page, picker) with a soft
  silhouette placeholder patched in place, then runtime-cached by the
  service worker for offline use. The database can grow to thousands of
  products while first load stays small. (2) Batch 1 expansion: +603
  products (378 → 981) from official sources first — Japan: Cezanne 32,
  KATE 34, Excel 26, Heroine Make 17, Majolica Majorca 27 (full current
  range), Shu Uemura 28, Shiseido 31, SUQQU 28, Addiction 28, Decorté
  29, RMK 30, THREE 27, SK-II 20; Korea: Etude 33, Peripera 26, Clio
  26, Innisfree 26, 3CE 31, Laneige 20, Hera 24, Espoir 25, Jung Saem
  Mool 25, Banila Co 24, Moonshot 12 (full current range), Sulwhasoo
  24, Rom&nd topped up to 37. Depth labels are honest: only Canmake,
  Majolica Majorca and Moonshot are labelled "Full range"; the rest of
  batch 1 is "Expanded range" (comprehensive makeup + hero skincare,
  not literally every SKU/refill/limited edition). Every new photo is a
  transparent cutout, contact-sheet checked. Per-product sources:
  catalogue-src/expand-v16-j1.json, expand-v16-j2.json,
  expand-v16-k1.json, expand-v16-k2.json. Upload set: index.html,
  catalogue.js, sw.js, README.md + photos/*.js (89 chunk files).

**v1.5** — products look like they are really on your shelf, and nobody
  has to search the web themselves. (1) Every catalogue product photo is
  now a transparent cutout: white/light background removed with
  edge-connected flood fill (so white tubes and clear compacts are not
  eaten), trimmed to the product, standing directly on the glass shelf
  with a soft shadow and no name underneath — tap to see the name.
  A handful of lifestyle-background shots (e.g. Pink Bear blush palette,
  Canmake hair mist) keep their backdrop where a clean cutout was not
  possible. (2) Add-to-box is a database selection: Brand → Type (only
  types that brand really has, with counts) → Product → Shade. The
  database grew from 234 to 378 products: Canmake full Hong Kong range
  (83 products, list/prices from official canmake.com.hk, photos from
  official Canmake USA / official distributor; refills and limited
  packaging duplicates excluded), Rom&nd expanded to 25, Judydoll to
  26, Maybelline to 26 (official stores; Maybelline shades not listed).
  Per-product sources: catalogue-src/canmake-full.json,
  expand-romand.json, expand-judydoll.json, expand-maybelline.json.
  catalogue.js is ~6.0 MB (~4.4 MB gzipped) with 378 cutouts + 89 logos
  packed as data URIs; first load downloads it once, then it is cached
  for offline use.

**v1.4** — type it and the exact photo stands on your shelf, even with
  no photo to upload: live catalogue suggestions while typing, a live
  Open Beauty Facts photo search (CORS-open API; best for Western
  drugstore brands, thin for Asian brands), official-site-first search
  links for 65 of the 89 brands (e.g. canmake.com.hk) that open in a new
  tab while your half-filled form is kept as a draft, paste-a-photo-link
  with preview, and "Find photo" on existing items. Canmake Nose Shadow
  Maker and Shading Powder added with official pack shots (234 products).
  Honest limit: a static page cannot read brands' official sites
  directly (browser CORS), so fully automatic official-site photo
  fetching needs the phase-two backend; v1.4 gets as close as a static
  app can.

**v1.3** — items saved by older versions (including the seed Examples) that
  had no photo reference now get their exact catalogue product photo back
  automatically (matched by brand + name; your own uploaded photos are never
  overwritten). Updating is reliable: the app page and catalogue are
  network-first with an offline cache fallback, the app checks for a new
  version on open, and Profile has a "Check for updates" button.

## Brand logos and product photos

Brand logos and product photos are the brands' own trademarks and pack
shots, downloaded from the public web on 2026-12-28 and shown only for
nominative identification in this prototype, so users can recognise each
brand and product exactly as it looks in store. For reliable upload the
images are packed into `catalogue.js` as base64 data URIs (`PP_IMAGES`
lookup, referenced by compact keys such as `l:chanel` and
`p:romand-juicy-lasting-tint`), so the app ships as text files only — no
separate image files need uploading. Logos are 224×128 WebP on white;
product photos are WebP (quality 85) at their original dimensions (max
480px) on white, without cropping or stretching the packaging, and are
lazy-loaded in the app. The source image folders and
`catalogue-src/*.json` manifests are kept in the workspace for provenance
and regeneration, but are not part of the upload set. Each brand tile
falls back to a letter monogram if a logo fails to load. Per-product sources are recorded in `catalogue-src/*.json`;
summary by brand:

- **1028** (Taiwan) — 2 products; sources: shop.cosmed.com.tw/SalePage/Index/11289536; www.s3.com.tw/TC/PDContent.aspx
- **3CE** (South Korea) — 5 products; sources: https://afamily.vn/trang-phuc-chon-hang-hieu-dat-tien-nhung-ky-duyen-van-me-met-mau-son-do-dat-cua-3ce-20180306233251168.chn; https://itonline.dongshihuafeng.com/3ce/3ce-multi-eye-color-palette-8g-rosy-muhly-110698.html; https://shopee.sg/3CE-Face-Blush-Soft-Salmon-1s-i.195238920.26929161243; https://shopee.ph/-3CE-Skin-Fit-Cover-Liquid-Concealer-(3-Types)-i.1527083161.42362538233; https://wholesale.q-depot.com/product/3ce-slim-fix-waterproof-mascara-black
- **4U2** (Thailand) — 2 products; sources: compare.ipricethailand.com/s/lip%204u2; host.thaipick.com/product/lazada/2332030
- **Addiction** (Japan) — 2 products; sources: maison.kose.co.jp/img/goods/L/MAKB019_main.png; static-spur.hpplus.jp/upload/image/manager/213/FyE4WVc-1200.jpg
- **Armani Beauty** (Italy) — 2 products; sources: www.maplaz.com/i/giorgio-armani-giorgio-armani-fondotinta-seta-luminosa-beige; clothbase.com/items/9b9bca1b_armani-beauty-lip-maestro-satin-9_armani-beauty
- **Artdeco** (Germany) — 2 products; sources: image.migros.ch/d/mo-boxed/v-w-1000-h-1000/o-af-1-t.clr-fff/fc283a21047105cd54e77fd9c632f20566808789/artdeco-eyeshadow-p; make4make.ru/makiyazh/makiyazh-glaz/podvodki/clarins/
- **Australis** (Australia) — 2 products; sources: www.ebay.com.au/b/Australis-Face-Powders/21021/bn_2597370; www.slant.co/topics/8199/viewpoints/1/~what-products-for-coloring-your-lips-last-the-longest~australis-velourlips-matte-lip-cream
- **Banila Co** (South Korea) — 2 products; sources: www.letoile.by/product/banila-co-nabor-balzam-dlya-litsa-ochishchayushchii-2-sht-/125400553; down-th.img.susercontent.com/file/30b575f6a3f1a1f59efb0fdf51196530@resize_w3840_nl
- **Barry M** (United Kingdom) — 2 products; sources: www.t1limos.com/; www.desertcart.com.kw/products/227144462-barry-m-cosmetics-satin-slick-lip-paint-red-my-lips
- **Benefit** (United States) — 2 products; sources: pagesix.com/2020/09/04/ulta-21-days-of-beauty-sale-2020-shop-celebrity-makeup-and-skincare/; www.bridestoday.in/beauty-grooming/story/a-step-by-step-guide-to-acing-a-no-makeup-beauty-look-576364-2021-09-27
- **Bourjois** (France) — 2 products; sources: beautybelleeg.com/brands/bourjois/; www.elcorteingles.es/perfumeria/A53112827-colorete-little-round-pot-bourjois/
- **Canmake** (Japan) — 7 products; sources: https://wafuu.com/en-gb/products/cammake-glow-fleur-cheeks-01-peach-fleur-6-3g; https://tao.hooos.com/goods_530803666215.html; https://u.yami.com/41997475; https://fineboys-online.jp/fashion/detail.php?id=5770; https://reviews.femaledaily.com/products/lips/lip-treatment/canmake/stay-on-balm-rouge-59?tab=reviews; https://canmakeusa.com/products/canmake-nose-shadow-maker (official Canmake USA store; also on official canmake.com.hk, HK$68); https://canmakeusa.com/products/canmake-shading-powder (official Canmake USA store; also on official canmake.com.hk, HK$88)
- **Carslan** (China) — 2 products; sources: img14.360buyimg.com Carslan mascara image; carslan.com/products/carslan-velvet-essence-lipstick
- **Cathy Doll** (Thailand) — 2 products; sources: kitbuy.vn/cathy-doll; www.konvy.com/cathy-doll/cathy-doll-speed-white-cc-cream-spf50-pa%2B%2B%2B-20ml-1-light-beige-97854.html
- **Catrice** (Germany) — 2 products; sources: www.notino.fr/catrice/hd-liquid-coverage-fond-de-teint/; tovaropediya.ru/product
- **Cezanne** (Japan) — 2 products; sources: anamall.ana.co.jp/contents/0183/img/goods/S/4939553041696.jpg; cache-cdn.cosme.net/media/cur-contents/file/parts/I0023541/26ccdc4afe204611cd1357fb3c161a09.jpg
- **Chanel** (France) — 5 products; sources: https://www.spendow.com/at/p/chanel-coco-noir-body-lotion-200-ml/3199_6259C27FD962; https://www.healthreaction.com/he/products/chanel-les-beiges-healthy-glow-foundation-30-ml; https://www.chanel.com/gb/makeup/p/181234/ombre-essentielle-multi-use-longwearing-eyeshadow/?utm_medium=email&utm_campaign=fb_mu_rougecocoshine_2026_&utm_source=owned_m_al&utm_content=flp_hglookwest_r0h1v&utm_term=email_static&mi_u=003Vh000007Rd7nIAC&mi_ecmp=001Vh000008KESAIA4&utm_term=rccshine-fabuleuselook&utm_content=894779&utm_id=d2fb2521-e789-42c6-811d-53d3a23503d0&sfmc_id=494733929&sfmc_activityid=d8de503a-99e7-4258-9394-6bc17af75b51&utm_medium=email; https://chanel.com/us/makeup/p/168728/joues-contraste-powder-blush; https://www.sephora.co.uk/p/chanel-hydra-beauty-micro-serum
- **Charlotte Tilbury** (United Kingdom) — 5 products; sources: https://thelomeyerblog.com/small-business-gifts/; https://blushandbronzelb.com/collections/charlotte-tilburry?page=2; https://smartcloset.me/product/10002faffx3021r50/charlotte-tilbury-airbrush-flawless-foundation-in-08-cool; https://nenna.fi/tuote/charlotte-tilbury-airbrush-flawless-finish-kirkastava-puristepuuteri-tayttopakkaus-savy-1-fair-8-g; https://beautrisa.com/best-lip-liners-for-mature-skin/
- **Clarins** (France) — 2 products; sources: www.notino.be/clarins/lip-comfort-oil-huile-a-levres-pour-un-effet-naturel-4386764/p-16184332/; www.allbeauty.com
- **Clinique** (United States) — 5 products; sources: https://www.kicks.se/clinique-moisture-surge-100-hour-auto-replenishing-moisturizing-face-cream-30-ml; https://shopping-onboard.tallink.com/en/mystar/product/clinique-dramatically-different-moisturizing-lotion-+-125-ml-221041; https://www.sogo.com.hk/tc/brand/clinique; https://www.whowhatwear.com/fashion/shopping/fashion-beauty-home-amazon-prime-day-sales-2025; https://www.lisegrosmann.dk/gamle-skonhedsdyder-2/
- **Clio** (South Korea) — 2 products; sources: reviewstar.iwinv.net/2024/03/31/%ec%9d%b8%ea%b8%b0-%ec%83%81%ed%92%88-new-%ed%81%b4%eb%a6%ac%ec%98%a4-%ed%82%ac%ec%bb%a4; gangnamisle.com
- **Colorkey** (China) — 2 products; sources: tanpopo.vn Colorkey Airy Lip Mirror listing; cdn.shopify.com Colorkey mascara image
- **Decorté** (Japan) — 2 products; sources: static.thcdn.com/productimg/original/13524385-2074925491737243.jpg; cdn.saksfifthavenue.com/is/image/saks/0400014953808_28GAIETY
- **Dior** (France) — 5 products; sources: https://glowandcareuae.com/collections/all; https://www.sephora.com.br/base-nars-natural-matte-longwear-88995559-802410.html; https://www.notos.gr/omorfia/makigiaz/matia/maskara/dior-diorshow-iconic-overcurl-volume-mascara--24h-wear--fortifying-effect-pg-4437/?Color=090 Black&utm_source=linkwise&lkws_12471=6a774157-3153-31fc-9395-da0f2e15ded8; https://www.glamdustbeauty.com/product/dior-backstage-rosy-glow-blush; https://smartcloset.me/product/2001215406519/dior-capture-totale-le-serum-1-7-oz-
- **e.l.f.** (United States) — 2 products; sources: www.matas.dk/stories-makeup-til-julefrokosten; beauty.chanhtuoi.com/san-pham/elf-cosmetics-sss5910/elf-cosmetics-halo-glow-liquid-filter
- **Espoir** (South Korea) — 2 products; sources: ads-partners.coupang.com/image1/PXQpqPTl4R_ruBVcPSMY9ElOZpHK_vue60-OkqqZO_GfVjGORvRal4lsF1XApXlTl5v94L-7kOVHsTWfWyiSRlbW; candydollbeauty.com/products/espoir-protailor-be-velvet-cover-cushion
- **Essence** (Germany) — 2 products; sources: www.pinkpanda.it/prodotto/essence-mascara-lash-princess-false-lash-effect-mascara; www.kup-lieky.sk/essence-lesk-na-pery-juicy-bomb-04-197645
- **Estée Lauder** (United States) — 5 products; sources: https://www.sephora.com.br/Kit-Serum-e-Base-Estee-Lauder-kit15color.html; https://chitanpitan.shop/product/%d8%b3%d8%b1%d9%85-%d8%a7%d8%b3%d8%aa%db%8c-%d9%84%d8%a7%d8%af%d8%b1-advanced-night-repair-%d8%ad%d8%ac%d9%85-50/; https://www.parfym.se/estee-lauder/lappar/pure-color-lipstick-creme-35g; https://www.kicks.se/estee-lauder-revitalizing-supreme-youth-power-creme-mini-15-ml; https://penhadutyfree.com/aua/shop/estee-lauder-sumptuous-extreme-lash-multiplying-volume-mascara/
- **Etude** (South Korea) — 5 products; sources: https://www.desertcart.in/brand/bedarling; https://makeup.com.ua/ua/product/1467440/; https://npay.amorepacificmall.com:443/kr/ko/product/detail?onlineProdSn=70715; https://imall.com/product/H1-HID-lights-High-Bright-quick-start-AC-12V-55W-Xenon-Lamps-Single-Beam-Bulbs-replacement-headlamp-Head-auto-source-5500K/Home-Improvement-Furniture-Apparel-Accessories-Electronic-Components-Supplies-Office-School-Garden-Automobiles-Motorcycles-Car/aliexpress.com/32812300833/144-8968513/en; https://kbeautyhouse.de/en/etude-house-drawing-eyebrow-21-3-brown/ET0052
- **Excel** (Japan) — 2 products; sources: cdn.yamibuy.net/item/06d4457ead28ce8a78467e41ead823fa_757x757.webp; yoyojapanofficial.com/wp-content/uploads/2026/08/a629db9f-make-up-excel-extra-rich-serum-in-powder-ex01-silky-beige-0-yoyojapanstore.png
- **Fenty Beauty** (United States) — 2 products; sources: staging-4.benable.com/anastasijaradonjic/fb8ea5ba885b2bb06f7b; frontend-production-aws.shoplook.io/outfit-preview/1503979
- **Florasis** (China) — 2 products; sources: ulta.com/p/blooming-rouge-love-lock-lipstick; ulta.com/p/florasis-flawless-jade-breathable-color-correcting-loose-powder
- **Girlcult** (China) — 2 products; sources: sunmag.me Girlcult blush image; boxflystore.net Girlcult lipstick listing
- **Givenchy** (France) — 2 products; sources: www.sephora.com.mx/products-781902.html; wizmetic.com/san-pham/son-givenchy-le-rouge-interdit-intense-silk-n339-grenat-cendre-54403
- **Glossier** (United States) — 2 products; sources: www.whowhatwear.com/spring-makeup-trends-2024; poshmark.ca/listing/GLOSSIER-BOY-BROW-IN-BROWN-BNIB-6a8277b1e912b3a75fa31228
- **Gucci Beauty** (Italy) — 2 products; sources: originalmakup.com/product/goldie-red-rouge-a-levres-mat-25/; shopozz.ru/catalog/brand/32081398-osnova-pod-makiyazh--gucci
- **Guerlain** (France) — 2 products; sources: www.bustle.com/p/10-genius-may-2017-beauty-products-youre-about-to-be-obsessed-with-54606; avatars.mds.yandex.net/get-mpic/4516625/2a00000192537c2c103b4c6dd4e9dbd3b654/orig
- **heme** (Taiwan) — 2 products; sources: shopee.tw/heme-%E5%96%9C%E8%9C%9C-%E7%89%B9%E8%AA%BF%E8%85%AE%E7%B4%85-(6.5g)-%E4%BF%AE%E5%AE%B9-%E7%BE%8E%E5%A6%9D-%E5%; critiquesnext.she.com/product/info/heme-extreme-satin-lipstick-01-soft-pink-43g/49395
- **Hera** (South Korea) — 2 products; sources: www.ssgdfs.com/en/goos/view/0/0/0/260898000413; testerkorea.com/Mobile/Product/Detail/view/pid/8905/cid/322
- **Hermès Beauty** (France) — 2 products; sources: dailyvanity.sg/beauty-reviews/transfer-proof-lipsticks-for-masks/; www.breuninger.com/de/marken/hermes/hermesistible/1001334312/p/
- **Heroine Make** (Japan) — 2 products; sources: www.cosme.com/src/static/bestcosme/2021/img/product/1000041543.jpg; www.isehan.co.jp/heroine/wp-content/uploads/2025/02/smooth_slide_01_02.png
- **Innisfree** (South Korea) — 2 products; sources: shopee.ph/-INNISFREE-No-Sebum-Mineral-Powder-(5g)-Oil-Control-Matte-Finish-Pore-Blur-Long-Lasting-K-Beauty-i.1678852941.; help.boxycharm.com/boxycharm/july-2025
- **Into You** (China) — 2 products; sources: yami.com Into You lip mud listing; qqpick.com blush roundup
- **Joocyee** (China) — 2 products; sources: poizon.am Joocyee lipstick listing; sukoshi.com/products/joocyee-cream-blush-duo
- **Judydoll** (China) — 2 products; sources: ulta.com/p/2-in-1-highlighter-contour-palette; media.ultainc.com (Ulta listing)
- **Jung Saem Mool** (South Korea) — 2 products; sources: origin-www.lanecrawford.com.hk/product/jsm-beauty/essential-skin-nuder-cushion-pink-light/_/EIU559/product.lc; eng.lottedfs.com/kr/event/eventDetail
- **KATE** (Japan) — 2 products; sources: chatuchak.vn/wp-content/uploads/2025/11/081120251762596315.jpeg; img06.weeecdn.com/item/image/034/738/49DEBEABE45F880A.webp
- **Kiko Milano** (Italy) — 2 products; sources: intertop.ua/ru-ua/product/lip-makeup-kiko-milano-5131923; www.my-origines.com/ch/fr/water-eyeshadow-R1934X00M.html
- **L'Oréal Paris** (France) — 2 products; sources: images.wehkamp.nl/i/wehkamp/949519_pb_01/l-oreal-paris-true-match-true-match-foundation-7-d-7-w-golden-amber-36005228625; www.bustle.com/beauty/the-best-mascara-for-your-lash-goals
- **Lancôme** (France) — 5 products; sources: https://www.preciosapr.com/collections/skin-care-treatments/Deep-Cleanses-And-Treatments; https://www.lancome.co.uk/makeup/face/foundation/teint-idole-ultra-wear-foundation/A00235-LAC.html?dwvar_A00235-LAC_color=095W; https://www.dress-for-less.de/25fd7b233a8f8e-lancome/; https://www.breuninger.com/ch/marken/lancome/hypnose/1000821624/p/; https://www.communitestore.com/blush-subtil-allik-p-15009868
- **Laneige** (South Korea) — 2 products; sources: img.magacol.jp/wp/uploads/382c5b86-9230-41c1-9c45-2a29955a293e.jpeg; compare.ipricethailand.com/s/g2g%20%E0%B8%84%E0%B8%B8%E0%B8%8A%E0%B8%8A%E0%B8%B1%E0%B9%88%E0%B8%99
- **Lise Watier** (Canada) — 2 products; sources: www.sephora.com/ca/en/product/lise-watier-portfolio-professional-correctors-P462876; www.desertcart.tn/brand/mukynny
- **Louis Vuitton** (France) — 5 products; sources: https://www.hwahae.com/zh/products/%E8%B7%AF%E6%98%93%E5%A8%81%E7%99%BB-LV-896-Monogram-Rouge-%E6%9F%93%E8%89%B2%E5%94%87%E8%86%8F/2159323; https://essentiallyhollywood.com/fashion-2/9-makeup-products-zendaya-actually-uses/; https://style.udn.com/style/story/8080/8948968?from=udn-catelistnews_ch2002; https://prtimes.jp/main/html/rd/p/000002090.000060591.html; https://www.hiamag.com/%D8%AC%D9%85%D8%A7%D9%84/%D8%AC%D8%AF%D9%8A%D8%AF-%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D8%AD%D8%B6%D8%B1%D8%A7%D8%AA/1799612-%D9%84%D9%88%D9%8A%D8%B3-%D9%81%D9%88%D9%8A%D8%AA%D9%88%D9%86-%D8%AA%D9%81%D8%AA%D8%AD-%D9%81%D8%B5%D9%84%D8%A7%D9%8B-%D8%AC%D8%AF%D9%8A%D8%AF%D8%A7%D9%8B-%D9%81%D9%8A-%D8%B9%D8%A7%D9%84%D9%85-%D8%A7%D9%84%D8%AC%D9%85%D8%A7%D9%84-%D9%85%D8%B9-%D8%A5%D8%B7%D9%84%D8%A7%D9%82-%D8%A3%D9%82%D9%84%D8%A7%D9%85-lv-crayon
- **MAC** (Canada) — 5 products; sources: https://o.benable.com/diorbitch1/flattering-lipstick-blush-shades-for-redheads-fair-skin-friendly-no-orange-tones-a7; https://www2.hm.com/sv_se/beauty/shop-by-product/makeup/face.html?page=48; https://www.globerada.com/l/mac-maquillaje/; https://sokos.fi/kategoria/kosmetiikka/uutuudet-ja-trendit/box-of-emotions/beauty-confessions; https://www.harrods.com/en-my/p/mac-powder-blush-000000000005712281
- **Majolica Majorca** (Japan) — 2 products; sources: i00.eu/img/781/1600x1600/6raii994/6239.jpg; www.shiseido.co.jp/sw/onlinestore/servicegarden/beautytopics/assets/img/articles/20251021_01/img_05.jpg
- **Make Up For Ever** (France) — 5 products; sources: https://development.bloomingdales.sa/%D9%85%D9%8A%D9%83-%D8%A3%D8%A8-%D9%81%D9%88%D8%B1-%D8%A7%D9%8A%D9%81%D8%B1-%D9%83%D8%B1%D9%8A%D9%85-%D8%A3%D8%B3%D8%A7%D8%B3-%D8%A7%D8%AA%D8%B4-%D8%AF%D9%8A-%D8%B3%D9%83%D9%8A%D9%86-30-%D9%85%D9%84-215322884.html; https://prettypublic.com/blogs/beauty/now-makeup-forever; https://themakeuppro.co.uk/products/make-up-for-ever-rouge-artist; https://ar-dev.bloomingdales.ae/make-up-for-ever-Mist-Fix-Setting-Spray-BEA216123074.html; https://livinginplainfield.com/wp-links.php?cid=29&thund=step+1+skin+equalizer&g=2
- **Marie Dalgar** (China) — 2 products; sources: alicdn.com Marie Dalgar eyebrow pencil image; hcpackaging.com Marie Dalgar Black Sands Mascara
- **Maybelline** (United States) — 2 products; sources: www.noon.com/uae-en/beauty/makeup-16142/face-18064/foundation/; www.Groupon.Co.Uk/discount-codes/blog/tiktok-made-me-buy-it
- **Milk Makeup** (United States) — 2 products; sources: www.bestskinscare.com/2026/12/haus-labs-foundation-reviews-silicone.html; www.kicks.se/milk-makeup-lip-cheek-stick-muse_10359420
- **Mistine** (Thailand) — 2 products; sources: shopee.co.th/MISTINE-Super-Model-Miracle-Lash-Mascara-(Black)-i.388038998.9535433552; shoporder247.com/san-pham/phan-phu-dang-canh-lau-troi-kem-chong-nang-lau-troi-khong-tham-nuoc-thiet-lap-trang-diem-su-co
- **Moonshot** (South Korea) — 2 products; sources: www.ksecret.com/en/moonshot-micro-correctfit-cushion-spf50pa-201; www.asianbeautywholesale.com/en/moonshot-powder-fixer-2-colors/info.html/pid.1066064354
- **NARS** (United States) — 5 products; sources: https://smartcloset.me/product/100185080065-chantilly-l-very-light-with-neutral-u/nars-radiant-creamy-concealer; https://www.pricerunner.se/pl/252-5315556/Makeup/NARS-Sheer-Glow-Foundation-Huahine-priser; https://www.cultbeauty.co.uk/p/nars-cosmetics-blush-4.8g-various-shades/10449354/?variation=10409368&rctxt=review; https://www.kicks.se/nars-mini-laguna-bronzing-powder-08; https://web.smartcloset.me/product/100052964101-sweet-disposition-100/nars-powermatte-lipstick
- **Natio** (Australia) — 2 products; sources: www.bestproductsaustralia.com/legacare%20biomimic%20foundation%20australia; www.davidjones.com/buy/bold-lipsticks-0aiz00a
- **NYX** (United States) — 2 products; sources: gifyu.com/image/Apx7; pbis.dev.instacart.tools/products/20987837
- **Pat McGrath Labs** (United States) — 2 products; sources: www.niche-beauty.com/en-lv/products/pat-mcgrath-labs-mothership-x-moonlit-seduction/545-241; www.fwrd.com/product-pat-mcgrath-labs-mattetrance-lipstick-in-flesh-3/PMCG-WU39/
- **Perfect Diary** (China) — 2 products; sources: yami.com/en/p/perfect-diary-thin-mist-lip-glaze-002; fitter.cosme.net product image
- **Peripera** (South Korea) — 2 products; sources: minajistore.com/search/Peripera/; www.caretobeauty.com/at/peripera-ink-mood-glowy-tint/height=32
- **Pink Bear** (China) — 2 products; sources: alicdn.com Pink Bear lipstick image; joomcdn.net Pink Bear blush image
- **Rare Beauty** (United States) — 5 products; sources: https://in.pinterest.com/ideas/rare-beauty-blush-png/917543003366/; https://Www.Beautycrew.Com.Au/products-beauty-editors-cant-live-without; https://community.sephora.com/t5/Beauty-Confidential/What-are-you-wearing-today-Pt2/m-p/6535466/highlight/true; https://tf20.thefoldline.com/rare-beauty-by-selena-gomez-liquid-touch-weightless-foundation-shade/; https://theguruindex.com/news/best-eye-makeup
- **Revlon** (United States) — 2 products; sources: www.kup-perfumy.pl/revlon-colorstay-makeup-for-normal-dry-skin-spf-20-foundation-30-0-ml-1394303; openport.com/
- **Revolution** (United Kingdom) — 2 products; sources: beautymarket.ma/collections/palette; www.boozt.com/is/is/revolution-beauty-london/revolution-conceal-define-concealer-c9_31556671/225462975
- **Rhode** (United States) — 2 products; sources: www.getthegloss.com/beauty/skincare/hailey-bieber-skincare-brand-rhode/; beautybrandskk.com/products/20535/pocket-blush-buildable-hydrating-cream-blush
- **Rimmel** (United Kingdom) — 2 products; sources: skincare.allwomenstalk.com/marvelous-mattifiers-for-your-skin-to-keep-you-shine-free/amp; beautyalerts.in/beauty-products/page/189/
- **RMK** (Japan) — 2 products; sources: m.media-amazon.com/images/I/31QU01YjDNL._UL1047_.jpg; shop.d-kintetsu.co.jp/img/goods/1/C230407800022016_1.jpg
- **Rom&nd** (South Korea) — 5 products; sources: https://shop.trendyseoul.com/products/the-juicy-lasting-tint?pr_prod_strat=e5_desc&pr_rec_id=087490e64&pr_rec_pid=8161685897269&pr_ref_pid=8161685930037&pr_request_id=23a8f8d2-760b-43b8-a901-bb94e38f232c-1796380455&pr_seq=uniform; https://benable.com/cystlla/korean-best-makeup-brand-on-budget; https://shopee.tw/【官方正品】rom-nd-勝過臉頰腮紅-3.4g-4g-i.478848180.10920002836; img.shoplineapp.com; https://kiyomihomeperu.com/producto/romnd-han-all-fix-mascara-volume-mascara-de-pestanas-para-volumen/
- **Shiseido** (Japan) — 5 products; sources: cdn2.sgliulian.com; https://krrot.net/luchshie-tonalnye-kremy-klassa-lyuks/; https://sasaashop.shop/product/shiseido-hydrating-cream-50ml-deep-moisture-for-glowing-skin/; https://www.kicks.se/shiseido; https://www.jadero.ro/produs/modernmatte-powder-lipstick-femei-ruj-mat-disrobed-506-4-g-729238147829
- **Shu Uemura** (Japan) — 2 products; sources: store.o-l-y.com/cdn/shop/files/shu-uemura_skin-care_ultime8_-sublime-beauty-oil_cleansing_450ml_a_1_main.jpg; cdn2.jomashop.com/media/catalog/product/s/h/shu-uemura-rouge-unlimited-lipstick-rd163-4935421705745.jpg
- **SK-II** (Japan) — 5 products; sources: https://tsubakibeauty.com/products/sk-ii-facial-treatment-essence?variant=56702745313545; https://nextstep-eg.com/?shop/items/M39740191290/; https://www.cosme.com/products/detail.php?product_id=407072; https://incidecoder.com/products/sk-ii-facial-treatment-clear-lotion-2; https://style.udn.com/style/story/8079/2325030
- **Solone** (Taiwan) — 2 products; sources: shopee.tw/universal-link/A-i.33206500.7009750306; biggo.com.tw/s/Solone%E5%94%87%E8%8A%AF
- **Sulwhasoo** (South Korea) — 2 products; sources: origin.feds.com.tw:443/cn/55/FashionFocus/Detail/272; mungart.com/search/Sulwahsoo%20%E0%B8%84%E0%B8%B8%E0%B8%8A%E0%B8%8A%E0%B8%B1%E0%B9%88%E0%B8%99
- **SUQQU** (Japan) — 2 products; sources: hrd-live.cdn.scayle.cloud/images//25eff196b1e801bcdaf94dfd8fd4e19a.jpg; goodsofjapan.com/cdn/shop/products/51TCgF4ALVL_1024x1024@2x.jpg
- **Tarte** (United States) — 2 products; sources: tartecosmetics.com/en-lv/products/shape-tape-concealer; web.smartcloset.me/product/2001216571048/tarte-smooth-operator-amazonian-clay-finishing-powder
- **THREE** (Japan) — 2 products; sources: images.900.tw/upload_file/53/content/c81c5e29-5f17-5913-deb0-d0c954f5fefe.jpg; tshop.r10s.jp/coscora/cabinet/images21/27255270514.jpg
- **Too Faced** (United States) — 2 products; sources: n.nordstrommedia.com/it/9abaa870-97c7-46e5-96bf-cd35ce9cdf4c.jpeg; www.nykaa.com/too-faced-better-than-sex-mascara-black/p/709541
- **Uhue** (China) — 2 products; sources: peonyneoma.com Uhue collection; yesstyle.com Uhue multi-use cream listing
- **Urban Decay** (United States) — 2 products; sources: benable.com/curatedbymaya/sweatproof-summer-makeup-that-doesn-t-move-a0; newsfragancias.com/profesionales/industria/loreal-presenta-urban-decay/
- **Valentino Beauty** (Italy) — 2 products; sources: www.styleandlabel.com/product/valentino-rosso-valentino-refillable-lipstick-10050207; www.varle.lt/makiazo-pagrindai/valentino-very-valentino-liquid-foundation-ma3-spf--43752473.html
- **YSL Beauty** (France) — 5 products; sources: https://www.breuninger.com/nl/b/yves-saint-laurent-beaute/touche-eclat/1000515824/p/?variant=59214a33df744389a7c4b74e37fa1739; https://www.parfumswinkel.nl/yves-saint-laurent/rouge-pur-couture/3-8-gr-lipstick-nude-7-3614273945356-237431/; https://apd-somaliland.org/?a=101638628; https://ar-development.bloomingdales.ae/toteme-%D8%A8%D9%86%D8%B7%D8%A7%D9%84%20%D8%AC%D9%8A%D9%86%D8%B2%20%D8%AF%D9%86%D9%8A%D9%85%20%D8%A8%D9%82%D8%B5%D8%A9%20%D9%83%D9%84%D8%A7%D8%B3%D9%8A%D9%83%D9%8A%D8%A9-CLO217624429xDarkBlue.html; https://www.matsuyaginza.com/en/ginza/events/fairs/spring-cosmetic-fair-2026/0120/color-palette
- **Zeesea** (China) — 2 products; sources: alicdn.com Zeesea foundation image; i.pinimg.com Zeesea loose powder image

## Local-only limits

- Account, box, posts and friends live in this phone's browser storage only.
  There is no cloud account or sync yet — that is phase two (Supabase, like
  Certport). Export a backup before changing phone.
- The feed is therefore personal for now; sharing with friends happens
  through the Profile QR code / text code.
- QR codes have a size limit: a very large box may not fit one QR code, in
  which case the app says so and offers the text code. Uploaded photos are
  not put in the QR code; catalogue photo references are.
- Camera scanning needs HTTPS (GitHub Pages provides it) and a real phone
  test. On iPhone the permission prompt shows the `github.io` address until
  a custom domain exists.

## Files

- `index.html` — the app (inline CSS/JS; QR libraries from CDN with
  text-code fallbacks)
- `catalogue.js` — the 89-brand / 234-product catalogue with all 89 brand
  logos and 234 product photos packed in as base64 data URIs (generated
  from the workspace source images and `catalogue-src/*.json` manifests,
  kept for provenance; not uploaded)
- `manifest.webmanifest`, `sw.js` — installable PWA; app shell +
  `catalogue.js` precached by the service worker
- `icon.svg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` —
  placeholder PP icons (final icon to be designed later)

Upload set for GitHub: `index.html`, `catalogue.js`, `sw.js`, `README.md`
(plus the unchanged manifest and PP icons already in the repo). All paths
are relative, so it works from a GitHub Pages project subpath
(e.g. `/PrettyPort/`).

## v2.4 — Flower Knows + AZTK
Added Flower Knows (50 products, every current makeup single on the official
flowerknows.co store; sets/accessories/fragrance/refills excluded) and AZTK
(24 products, every single on YesStyle plus Kiokii jelly pot; bundles excluded,
no accessible official global store). All with transparent cutout photos in
photos/flower-knows.js and photos/aztk.js. Sources:
catalogue-src/expand-v24-flowerknows-aztk.json. 91 brands, 2,723 products.

## v2.5 — Canmake photo fixes, pull-to-refresh, no double-tap zoom
- Re-cut 12 glitched Canmake photos (hair mist lifestyle rectangle, Glow Fleur
  Cheeks scene, white halos on powders/perfume/top coat, blister/badge shots
  tightened) with edge flood-fill + halo erosion; chunk version bump forces
  fresh pack.
- Pull-to-refresh like Houseport: pull down at top, hold 1.5s (bar fills) or
  release past threshold; saves tab, checks service-worker update, reloads,
  restores tab with "Updated" toast. Excluded in sheets/tutorial/splash/inputs.
- Double-tap zoom cancelled (viewport maximum-scale + touch-action manipulation).

## v2.6 — Sync bug fix (row-first)
- Box sync is row-first: the box_items row is created/updated before any
  own-photo upload, so a photo failure can never block the item itself
  (the Certport file-first pattern). Failed photos set photoPending and
  retry on Sync now / merge.
- Merge and Sync now count real results and report honestly
  ("N uploaded, M couldn't sync — tap Sync now to retry"); the merge
  offer stays until everything succeeds. Avatar upload retries on sync.
- Switching an item to a catalogue/linked photo clears the stale cloud
  photo path; applying a database photo syncs immediately.
- Feed: if makeup rows or photo fail after the post row is created, the
  post stays in the account with an honest partial message — no local
  duplicate is saved.
