# providers/ — built-in provider source

Provider source for the **VEGA-BEAST** app, hosted inside this repo under
`providers/` (no separate providers repo needed). The app seeds this source
automatically on first launch and installs every enabled provider below —
users never add a source by hand.

Source URL the app uses:
`https://raw.githubusercontent.com/sakibulhasannirob/VEGA-BEAST/refs/heads/main/providers`

## How it works

- `providers/manifest.json` lists the providers: `value`, `display_name`,
  `version`, `icon`, `type` (`global` / `english` / `india` / `italy` /
  `anime` / `drama`), `disabled`, `adult`, `hasSettings`, `capabilities`.
- Each provider's code lives in `providers/dist/<value>/`:
  - `posts.js` — `exports.getPosts`, `exports.getSearchPosts` → `Post[]`
  - `meta.js` — `exports.getMetaData` → `Info`, optional `exports.getDetails`
  - `stream.js` — `exports.getStream` → `Stream[]`
  - `catalog.js` — `exports.catalog`, `exports.genres` (home rows)
  - `episodes.js` — `exports.getEpisodeLinks` → `EpisodeLink[]` (series)
  - `settings.js` — `exports.settings` (optional; needs `"hasSettings": true`)
- Required files depend on `capabilities`: `catalog` + `stream` + `search`
  (the default) requires posts, meta, stream and catalog.
- Every module file must start with the version stamp, matching the manifest:

  ```js
  // @vega-provider demo
  // @vega-version 1.0.0
  ```

  All files of a provider must carry the same stamp, or the app rejects the
  update as a half-propagated deployment.

`providers/dist/demo/` is a **template only** — it returns demo/empty data and scrapes
nothing. Replace its modules with your own provider code (your own or
licensed sources), or copy the folder to start a new provider.

## Updating a provider (no new APK)

1. Edit the files in `providers/dist/<value>/`.
2. Bump `version` for that provider in `providers/manifest.json` (e.g. `1.0.0` → `1.0.1`).
3. Update the `// @vega-version` stamp in **every** module file of that
   provider to the same new version.
4. Push to `main`.

The app re-checks this manifest automatically (manifest cache expires after
24 hours; provider update checks run on startup and every 6 hours) and
downloads the new modules by itself. Users get the fix with no app update.

## Adding a new provider

1. Copy `providers/dist/demo/` to `providers/dist/<your-value>/` and write your modules.
2. Fix the `// @vega-provider <your-value>` stamp in every file.
3. Add an entry to `providers/manifest.json` with the same `value` and a `version`.
4. Push to `main`. New installs auto-install it; existing users can install
   it from Settings → Provider Manager.

## Disabling a provider

Set `"disabled": true` in `providers/manifest.json` and push. It stops being
auto-installed on new setups.
