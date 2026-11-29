## Context

Greenfield Expo SDK 58.1.0 project at the repo root, scaffolded with `blank-typescript`. Expo Go compatible, Continuous Native Generation (no `ios/` or `android/` directories). React 19.3.0, React Native 0.88.1, TypeScript 6.0.3. The product is a gothic sterling-jewelry concept store with a 3D customizer; it must run on phone and web from one route tree.

No existing code, no existing specs. Project rules live in `AGENTS.md` and require `src/app/` routing, `@expo/agent-cli install` for packages, and lint + typecheck before any done claim.

## Goals / Non-Goals

**Goals:**

- One Expo Router tree for iOS, Android and web
- A storefront that can be browsed and a piece that can be configured and seen in 3D in under a minute
- All jewelry geometry original, generated in code, with no third-party model files
- A typed configuration model where invalid combinations cannot be represented
- Token-driven styling with a light base and a dark variant

**Non-Goals:**

- Real payments, accounts, inventory, or order fulfilment — the cart is a concept cart in memory
- Reproduction of the Chrome Hearts cross, logo, or any trademarked asset
- Native SwiftUI/Jetpack Compose screens or a custom dev build
- Offline persistence, push notifications, and analytics

## Decisions

**3D engine — `expo-gl` GLView + `expo-three` + Three.js.** The SDK 58 GLView doc lists `expo-go` as a supported platform and recommends `expo-three` for Three.js. This keeps the app inside Expo Go. Alternative: a WebView hosting `model-viewer`; rejected because gesture control and correct disposal are harder to guarantee and WebView media has already produced silent-playback failures in this house. Alternative: `@react-three/fiber/native`; rejected as an extra abstraction over the same GL context with no SDK 58 doc coverage here.

**Geometry — procedural `ExtrudeGeometry` from a path, not a downloaded model.** A customizer needs live parameters; a static GLB cannot change proportions. Procedural geometry also removes all asset licensing questions. The gothic cross outline, flared tips, bevel and engraved detail are built from a path plus a small number of primitives.

**Configuration model — discriminated unions in one `src/domain/` module.** Metal, finish, size, engraving and gems are separate axes with closed sets of values. The viewer consumes a single immutable `Configuration`; UI dispatches changes through one reducer. Invalid states are unrepresentable without runtime validation.

**UI components — `@expo/ui` native controls where available.** Buttons, segmented controls, sliders and sheets come from the native component set before React Native built-ins. Product grids use `FlatList`. Style values come from one token module; no hardcoded colors in screens.

**Catalog — local typed fixtures.** The storefront reads a typed array in `src/data/catalog.ts`. No network dependency, so the surface works on first launch with no backend.

**Visual check — web surface first.** Expo Router web gives the fastest real-paint verification; native is checked with the agent CLI once the web surface is proven.

## Risks / Trade-offs

- `expo-three` may lag SDK 58 → install with `@expo/agent-cli install`, run typecheck and `doctor`, fall back to a thin GLView + Three.js renderer adapter if a type or runtime break appears
- GL context churn on navigation → dispose renderer, geometries and materials on unmount and cap device pixel ratio at 2
- Heavy geometry on low-end phones → cap curve segments, reuse one geometry per configuration change, avoid per-frame allocation
- Expo Go excludes some native modules → keep every dependency checked against the Expo Go column in the SDK 58 docs before installing
- Brand perception → the app is presented as a concept study in a gothic vocabulary, never as an official Chrome Hearts product; copy uses the house neutral-voice rule

## Migration Plan

Not applicable — greenfield. Rollback is removal of the change directory and the generated app files; no external state is touched.

## Open Questions

None blocking. Cart persistence and checkout are deliberately deferred to a later change.
