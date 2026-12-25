---
name: open-shop
description: Turn the sample shop into the owner's own shop. Fits the name, colors, copy, products, contact details, shipping fee, tab titles and icons to the business, connects database and storage, copies the products, detail pages, photos, stock, banners and home sections into them, prepares the admin and switches the site to live data. Use when the user sends the setup message with their business details, asks to fit the site to their shop, connect a database or storage, edit products in the admin, start selling, take real orders or logins, or asks why the admin is empty or an order was not received.
---

# Open the shop

The tables, migrations and admin already exist; only the database and storage are
not connected. What visitors see now is a sample from `src/lib/sample-shop`, and
their cart and orders stay in their own browser. This skill makes that sample the
owner's shop, then moves it into the database so the owner edits it in the admin.

Run it from start to finish.

- The setup message with business details, or "우리 가게에 맞게 바꿔 줘": fit the shop first
  (steps 1 to 3), then connect.
- "DB 연동해줘" or "스토리지 연동해줘" alone: start at step 4 with the sample as it is.
  Copying needs both resources, so say in one sentence that you will connect both.

## Check what is already done

Run only the missing steps. Never print environment values.

| Step | Done when |
| --- | --- |
| Fitted to the business | `src/lib/shop-info.ts` and `src/lib/sample-shop/items.ts` hold the owner's details and products |
| Database, storage | `list_cloud_resources` shows both `ready`, and `.env` has `DATABASE_URL` and `COMWIT_STORAGE_PUBLIC_BASE_URL` |
| Tables and sample | `pnpm seed:catalog` succeeds with 0 new products (safe to rerun) |
| Live | `list_envs` has `NEXT_PUBLIC_SHOP_MODE=live` and the last deployment is newer |

## Steps

1. **Check what was given.** Read the message, any attached files and
   `src/lib/shop-info.ts`. Note what is filled in, what is blank and what is still a
   placeholder. If the shop is already live, change it in the admin instead of the
   sample files and skip to what is missing.
2. **Ask for the blanks once.** One message with everything you still need: the blank
   lines, legal details for the footer (대표, 사업자등록번호, 통신판매업 번호), 전성분,
   사용기한, 만든 곳 and 화장품책임판매업자 of each product as printed on its package, whether
   any product is a reviewed or reported 기능성화장품 (see below), a logo and photos (products
   straight from the front, textures, people with a towel) if they have any, and the admin
   login ID and password (step 9). Do not
   ask again for what was given. If the owner says to decide or leaves something open,
   keep the sample there and list it at the end. Keep working on what is already known.
3. **Fit the shop to the business.** Change every place in the table below, then open the
   home, the product list, one product, `/pair`, the cart and the order sheet at 1440px and
   390px. Pick every combination on `/pair` once: each must give a product the owner sells.
   `grep -rni "last rinse\|라스트린스" src docs/brand` must find nothing but comments.
   No sample name, product or placeholder may remain where the owner gave a real one.
4. **Say what will happen.** A database and a public photo storage will be created, the
   shop copied in, and the site switched to the real shop at the end. The setup message or
   a request to connect is the approval for the remaining steps, migration included: go
   on without asking again. When you are the one suggesting it, wait for a yes.
5. **Connect.** Follow `docs/shop-resources.md`: `setup_database`, then
   `setup_storage` with `"public": true`, and run every returned `nextSteps`. Keep
   the existing schema and storage client; do not install a generic scaffold.
6. **Create the tables.** Summarize `migrations/`, then run `pnpm drizzle-kit migrate`.
   If the database already holds other tables, stop and ask.
7. **Copy the shop.** Run `pnpm seed:catalog`. It uploads the photos and registers the
   categories, products with their detail pages, options and stock, banners and home
   sections. It never overwrites a product the owner edited or a saved home, so fitting
   the shop (step 3) comes before this step.
8. **Settings.** Put these in the local `.env` and in `upsert_envs`:
   `NEXT_PUBLIC_SHOP_MODE=live`, `APP_URL` and `SITE_URL` (the deployed address in
   `upsert_envs`, see Deploy step 1 in `AGENTS.md`; the local one in `.env`, without
   `SITE_URL`), `SHOP_NAME`, `SHOP_SHIPPING_FEE` and `SHOP_FREE_SHIPPING_THRESHOLD`
   when the owner gave them, and
   different long random values for `APP_AUTH_SECRET` and `ADMIN_AUTH_SECRET` if
   missing. Keep existing secrets, since changing them signs everyone out. Set the admin
   path with `pnpm admin:path` and register `NEXT_PUBLIC_ADMIN_BASE_PATH` too.
9. **Admin account.** The owner chooses the login ID and password. Follow
   `src/services/admin/.ai.md`; never invent or show them.
10. **Check, then publish.** Locally compare the home, one product and the admin product
    list with what you checked in step 3 (or the sample). Run `pnpm run validate` and
    `pnpm test`, commit, push, publish and open the live site.

## What to change for the business

Use only what the owner gave. Never invent years in business, reviews, awards,
certifications, origins or ingredients; leave out what is unknown and list it at the end.

| What | Where |
| --- | --- |
| Name, logo letters, one-line intro, contact, address, opening hours, business numbers, delivery note | `src/lib/shop-info.ts`. Header, first screen, footer, app name, tab titles and share text follow it. `wordmark` fills the first screen in one line: keep it to about 12 letters, or lower the size of `.lr-mark h1`. |
| Products, sizes, prices, stock | `items` in `src/lib/sample-shop/items.ts`. Replace the sample products; do not mix them with real ones. A sold-out size goes in `soldOut`, a price per size in `prices`. |
| Colors and scents | `lines` in `items.ts`: one color per range or scent. A product names its line in `line`. The color must equal the wall of that banner photo; measure it from the photo. Fewer than five products in a line is fine, the row under the banner gets shorter. |
| Which shampoo and treatment go together | `pair` in `items.ts`: `scalps`, `ends` and one rule for each combination. Use only what the owner recommends. Leave a combination out and the first product of the category appears; say so. |
| Banners, textures, home sections | `banners`, `textures`, `sections` in `items.ts`. They name lines and product ids, so change them with the products. |
| Ingredients list, expiry, maker, 책임판매업자, functional cosmetic | `cosmeticFacts` in `items.ts`, or `facts` per product. A placeholder stays until the owner has confirmed the value. |
| Shipping fee and free-shipping threshold | `SHIPPING_FEE` and `FREE_SHIPPING_FROM` in `src/lib/sample-shop/visitor.ts` now, the two `SHOP_` settings in step 8 once live |
| Menu, page titles and words such as 두피, 머리끝 | `storefrontText` in `src/lib/ui-text.ts`, bottom tabs in `src/services/app/page/layout/app-tabs.ts`, `title` in `src/lib/seo/site-config.ts` |
| Text and background colors | "가게 테마" `:root` at the top of `src/app/globals.css`, `themeColor` in `src/lib/pwa/config.ts`. `--tone` there is only the footer and screens without a line. Text on a color is derived (`--deep`); check it stays at 4.5:1 on dark or strong colors. |
| Photos | `public/sample/`, sizes in `pictureSize` of `items.ts`. The README table "사진" says how each place is shot. Product photos need a transparent background and a 480px copy named `-s.webp`. Without photos, keep the sample ones that still fit and give the owner the list of what to replace. |
| Favicon and app icon | `docs/brand/icon.html`, screenshot at 1024×1024, then `pnpm brand:icons <picture>` |
| Share image | `docs/brand/og.html`, screenshot at 1200×630 to `public/og.png` |

### Functional cosmetics, in this order

1. Ask which products, if any, are 기능성화장품 that 식약처 has reviewed or taken a report for.
   No answer means none.
2. For such a product ask for the review or report document and copy its wording. Write it in
   that product's `facts` under 기능성화장품. `탈모 증상 완화` may appear only there and only
   when the document says so.
3. For every other product remove the 기능성화장품 row and write no function at all.
4. Search the copy once more: `grep -rn "탈모\|발모\|육모\|모발 성장\|치료\|재생" src/lib/sample-shop`.
   Never write that a cosmetic treats hair loss or grows hair, whoever asks. Do not add
   before-and-after photos or reviews the owner did not provide.

Tests and stories read the sample, so they follow these changes. If one fails after the
change, the sample broke a rule (a link to a missing product, a missing photo, a swatch
without its option); fix the sample, not the test.

## If something fails

| Problem | Do |
| --- | --- |
| `seed:catalog` stops | Check that both resources are `ready` and the migration ran, then run it again. It continues where it stopped and skips uploaded photos. |
| Photos point to an old storage | Remove `.agents/state/seed-photos.json` and run it again before any product is registered. |
| The shop is empty after switching | Step 7 did not finish. Take `NEXT_PUBLIC_SHOP_MODE` out, publish, finish step 7, then switch again. |
| The home or a product did not change on a rerun | Intended: saved homes and existing products are never overwritten. Edit them in the admin. |

## Tell the user

- What still uses the sample: photos, texts and details the owner did not give.
- The live shop looks like the one just checked. Give the full admin address and say where things are:
  상품과 SKU → 수정 for photos, options, prices and 상세페이지; 상품과 SKU → 카테고리 관리 for
  category names and photos; 재고 for stock; 연결 설정 for banners, colors (색 한 줄),
  두피와 모발 짝짓기, textures and home sections.
- Whatever is still a sample (prices, facts, stock, business details) must be replaced
  before selling. Each detail page says so at the bottom until the owner clears
  "맨 아래 안내".
- Orders open only after payment is set up. Until then checkout says payment is being
  prepared. When asked, continue with "Payment continuation" in `AGENTS.md`.

## Do not

- Do not switch to live before step 7 succeeds: an empty database shows an empty shop.
- Do not edit `src/lib/sample-shop` to change a live shop. Use the admin.
- Do not delete `src/lib/sample-shop` or `public/sample`: stories and tests use them.
