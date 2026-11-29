## 1. Setup

- [x] 1.1 Install `expo-router`, `expo-gl`, `expo-three`, `three`, `expo-asset`, `expo-file-system` and UI modules via `@expo/agent-cli install`
- [x] 1.2 Configure Expo Router in `app.json` and `index.ts`, create `src/app/` root layout and redirect
- [x] 1.3 Create the token module and wire a light base with dark variant

## 2. Domain and fixtures

- [x] 2.1 Define closed value sets and the immutable `Configuration` type in `src/domain/`
- [x] 2.2 Implement the configuration reducer, default values and price calculation
- [x] 2.3 Add typed catalog fixtures for cross pieces, rings and chains
- [x] 2.4 Implement the in-memory cart store with add, remove, count and total

## 3. Storefront

- [x] 3.1 Build the hero and category filter on the home route
- [x] 3.2 Build the product grid with a native list and a named empty state
- [x] 3.3 Build the product detail route with route-param lookup and an unknown-piece empty state

## 4. 3D viewer

- [x] 4.1 Build the original gothic cross path and extruded geometry in `src/three/`
- [x] 4.2 Build the GLView host with an `expo-three` renderer, studio lighting and metal materials
- [x] 4.3 Add touch and pointer orbit with a stable angle across configuration changes
- [x] 4.4 Dispose renderer, geometry and materials on unmount; keep the GL drawing buffer at ratio 1

## 5. Customizer

- [x] 5.1 Build native controls for metal, finish, size, engraving and gems with visible values
- [x] 5.2 Wire each control to the reducer and confirm the viewer updates in place
- [x] 5.3 Add reset to factory default and verify no stale state survives

## 6. Cart and finishing

- [x] 6.1 Build the cart route with remove and running total
- [x] 6.2 Add `JOURNAL.md`, `DOCS.md` and `README.md` with run commands and the structure record
- [x] 6.3 Verify the web surface paints at 390x844 in both palettes; native device run remains a follow-up

## 7. Verification

- [x] 7.1 Run `npx @expo/agent-cli lint` and `npx @expo/agent-cli typecheck` to zero diagnostics
- [x] 7.2 Run `npx @expo/agent-cli doctor` and resolve project-specific findings
- [x] 7.3 Run `openspec validate add-jewelry-concept-store` and confirm the change passes
