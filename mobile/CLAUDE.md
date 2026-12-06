# mobile/: Titik Sejarah study app (Expo)

Read `mobile/AGENTS.md` and `mobile/README.md` first. Key rules:
- Expo SDK 58, React Native 0.88, TypeScript, Expo Router (`src/app/`). docs.expo.dev and api.expo.dev are blocked here:
  take versions from `expo/bundledNativeModules.json` and use `EXPO_OFFLINE=1`.
- Never put a stack route under a tab's path (caused an infinite render loop); the reader is `/baca/[id]`.
- Content packs `src/data/packs/` (run `node scripts/gen-packs.mjs`), Kertas 1 papers `src/data/papers/` (`node scripts/gen-k1.mjs`),
  Kertas 2 sets `src/data/k2/` (`node scripts/gen-k2.mjs`). All from Alep's Drive notes and Bank Soalan.
- Brand palette unchanged; UI copy has no dashes, arrows or exclamations.
- Checks: `npm test`, `npx tsc --noEmit`, `EXPO_OFFLINE=1 npx expo export --platform android`.
- Release: raise `version` and `android.versionCode` in `app.json`; the GitHub Actions workflow publishes `TitikSejarah.apk`
  (releases/latest/download/TitikSejarah.apk). Alep has no laptop: deliver APKs, not Expo Go steps. Current version 1.4.0.
