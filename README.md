# Sailens Website

The official static website for `sailens.com`, built with Astro. Target repository: `wnbotoo/sailens-site`.

## Languages

- **English (default)**: `/` and `/privacy/`
- **Simplified Chinese**: `/zh/` and `/zh/privacy/`
- **Japanese**: `/ja/` and `/ja/privacy/`

All copy lives in [`src/i18n.ts`](src/i18n.ts).

## Local Preview

Use the Node.js version specified in `package.json` and `pnpm`.

```sh
pnpm install --frozen-lockfile
ASTRO_TELEMETRY_DISABLED=1 pnpm exec astro dev --background --host 127.0.0.1
```

Open [English](http://127.0.0.1:4321/), [中文](http://127.0.0.1:4321/zh/), or [日本語](http://127.0.0.1:4321/ja/). Manage the background server with `pnpm exec astro dev status`, `pnpm exec astro dev logs`, and `pnpm exec astro dev stop`.

Run `pnpm build` to generate `dist/` for static hosting.

## Android Releases

[`src/site.ts`](src/site.ts) defines the GitHub Releases page used by every download link.

Before publishing the website, verify that the release and its signed APK are visible in a signed-out browser.

The operating limits link uses [a Pages Function](functions/operating-envelope.js).
It reads [the latest public manifest](https://github.com/wnbotoo/sailens-app/releases/latest/download/release-manifest.json)
when the link is opened. `source.platformCommit` selects the exact Android platform
revision. The Chinese homepage requests the Simplified Chinese document. English and
Japanese use the English document. Ordinary app releases require no website edits.

Deploy with Cloudflare Pages Functions enabled from the repository root and `dist/`
as the output directory. Only `/operating-envelope/` and its slashless form invoke
the Function. Static previews and failed manifest lookups lead to the latest release
notes. Keep the manifest asset name and the two platform document paths stable.

Run `node --test` for redirect tests. After `pnpm build`, use `wrangler pages dev dist`
to check both `/operating-envelope/` and `/operating-envelope/?lang=zh` locally.

## Design & License Notes

- Astro templates use Tailwind utilities. [`src/styles/global.css`](src/styles/global.css) defines the theme, base styles, and shared utilities. The `dark:` variant follows the `data-theme` switch.
- Default language: English (`en`), with Simplified Chinese (`zh-CN`) and Japanese (`ja`) routes, `hreflang` metadata, and native light/dark mode.
- Brand mark: `public/sailens-icon.svg` (circular pathway + acoustic guidance arc).
- Safety notice, device requirements, privacy policy, and AGPL-3.0 / Ultralytics YOLO attribution follow the official release repositories (`wnbotoo/sailens-app` and `wnbotoo/sailens-android`).
