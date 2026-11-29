# Reliquary — gothic jewelry concept store

An Expo app that browses original gothic jewelry studies and configures a cross in 3D. iOS, Android and web share one Expo Router tree under `src/app/`.

This is a concept study in a gothic vocabulary. It does not use the Chrome Hearts cross, logo, or any branded asset.

## Run

```bash
npx @expo/agent-cli install          # install from the lockfile
npx @expo/agent-cli start            # Metro dev server
npx @expo/agent-cli dev --ios        # app on a device or simulator
npx @expo/agent-cli dev --android
npx @expo/agent-cli typecheck
npx @expo/agent-cli lint
```

Web surface is served at `http://localhost:8081`.

## Structure

| Path | Role |
|---|---|
| `src/app/` | Screens and navigators (routes only) |
| `src/domain/` | Closed value sets, configuration type, price rules |
| `src/data/` | Typed catalog fixtures |
| `src/three/` | Original cross geometry |
| `src/components/` | Viewer, controls, shared header |
| `src/state/` | Theme and cart providers |
| `src/theme/` | Light/dark tokens |
| `openspec/changes/` | Change proposals, specs, design, tasks |
| `docs/mocks/` | Visual proofs |
| `JOURNAL.md` | Decisions and context |
| `DOCS.md` | Developer board |

## Spec

`openspec/changes/add-jewelry-concept-store/` holds the proposal, three capability specs, design and task ledger.
