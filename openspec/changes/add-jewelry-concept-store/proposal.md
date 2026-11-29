## Why

There is no shopping surface for gothic sterling jewelry that lets a buyer configure a piece and see the result immediately on a phone. A concept storefront with a live 3D customizer turns browsing into a hands-on design session on the same screen.

The target is a Chrome Hearts-inspired gothic vocabulary — crosses, fleur-de-lis, scrollwork, oxidized silver — expressed as original geometry. The brand's exact cross and logo are not reproduced.

## What Changes

- Add an Expo Router app that runs on iOS, Android and web from one `src/app/` tree
- Add a storefront: hero, category filters, product grid, and product detail
- Add a 3D jewelry viewer backed by `expo-gl` and Three.js, interactive by drag on touch and pointer on web
- Add a customizer with metal, finish, size, engraving and gem choices that update the rendered piece
- Add a concept cart that holds configured pieces and shows a running total
- Add a token-driven visual system (blackened chrome, silver, oxblood) with light as the base and dark as a variant
- Add fixtures for the catalog and a typed domain model with invariants encoded as types

## Capabilities

### New Capabilities

- `storefront`: Browse a curated catalog, filter by category, open a product, and hold configured pieces in a concept cart
- `jewelry-viewer`: Render an original gothic cross in 3D with orbit interaction on touch and pointer input, across native and web
- `jewelry-customizer`: Change metal, finish, size, engraving and gem accents and see each choice on the rendered piece

### Modified Capabilities

None — no existing specs.

## Impact

- New Expo SDK 58 project at the repo root; routes under `src/app/`, non-route code under `src/`
- New dependencies installed through `@expo/agent-cli install`: `expo-router`, `expo-gl`, `expo-three`, `three`, and supporting UI modules
- `app.json` gains the Expo Router scheme and web bundler config; no `ios/` or `android/` directories are created by hand
- Brand note: original gothic geometry only, no trademarked cross or logo assets; the Sketchfab "Chrome Hearts Cross" `568a92e` carries a `NoAI` restriction and is excluded
