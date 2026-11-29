# Journal

Append-only decisions and context for this repo.

## 2026-11-29 — Expo concept store opened

- Scaffolded Expo SDK 58.1.0 with `blank-typescript`, git initialized.
- OpenSpec change `add-jewelry-concept-store`: proposal, specs for `storefront`, `jewelry-viewer`, `jewelry-customizer`, design and tasks; `openspec validate` passed.
- Platform decision: one Expo Router tree under `src/app/` for iOS, Android and web; no `ios/` or `android/` directories by hand.
- 3D decision: `expo-gl` GLView + `expo-three` Renderer + Three.js, all Expo Go bundled. `react-native-web` was missing for the web bundle and was added.
- Asset decision: original gothic cross built from a code path (`src/three/crossGeometry.ts`). No third-party model files. Sketchfab `568a92e` carries `NoAI` and was excluded; Chrome Hearts marks and the exact cross were not reproduced.
- Renderer fix: GLView owns the scaled drawing buffer, so `Renderer` uses `pixelRatio: 1` and `setSize(..., false)`. The first pass applied the ratio twice and cropped the piece on high-DPI screens.
- Controls decision: `@expo/ui` `Picker`, `Slider` and `Button` wrapped in `Host`; `FlatList` for the catalog because `List` is not virtualized.
- Light is the base palette; dark is the variant toggled from the header.

## 2026-11-29 — Structure observed and adopted

- Observed before first file: empty directory, no rules file, no OpenSpec root.
- Adopted: Expo Router routes in `src/app/`, domain in `src/domain/`, fixtures in `src/data/`, scene code in `src/three/`, controls in `src/components/`, state in `src/state/`, tokens in `src/theme/`, capture assets in `docs/mocks/`.

## 2026-11-29 — Gates and dependency dedupe

- `react-native-web` was missing from the scaffold and broke the web bundle; installed through the agent CLI.
- Doctor found a duplicate `react@17.0.2` pulled under `expo-three` by `@expo/browser-polyfill`. Pinned `overrides.react = 19.3.0`; doctor now reports 20/20.
- Final gates: typecheck clean, lint clean, doctor 20/20, `openspec validate` passed.
- Verified at 390x844: catalog, gold/garnet re-render, price update to $825, cart add and total, dark variant. Captures in `docs/mocks/2026-11-29-jewelry-concept-store/`.
- Native device smoke not run: no simulator or device is attached to this machine. Web emulation is the visual proof on disk.

## 2026-11-29 — Remote published

- Owner authorized publishing in this turn. Created `stussysenik/jewelry-customizer` as private via `gh repo create --private --source=. --remote=origin --push`; private chosen as the reversible default, public is one command away.
- Pushed all three commits to `main`; `git ls-remote origin refs/heads/main` and local `HEAD` both read `70c9e407d73e4b108c7610180a12df47fa578c1b`.
- Working tree clean after the push; origin points at `https://github.com/stussysenik/jewelry-customizer.git`.
