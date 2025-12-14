### Quick context

- Project type: Expo (React Native) app using file-based routing via `expo-router`.
- Main dev commands: `npm install`, `npm start` / `npx expo start`, `npm run android|ios|web`, `npm run lint`.

### Architecture & key files

- Routing: file-based routing lives in the `app/` directory. Top-level router stack is [app/\_layout.tsx](app/_layout.tsx#L1) and the tab layout is [app/(tabs)/\_layout.tsx](<app/(tabs)/_layout.tsx#L1>). Note `unstable_settings.anchor` is used to mount the `(tabs)` group.
- Theming: color tokens live in [constants/theme.ts](constants/theme.ts#L1). Use `useThemeColor` ([hooks/use-theme-color.ts](hooks/use-theme-color.ts#L1)) and `ThemedText`/`ThemedView` components to get theme-aware colors. Web hydration guard is implemented in [hooks/use-color-scheme.web.ts](hooks/use-color-scheme.web.ts#L1).
- UI patterns: small, focused presentational components in `components/` (e.g. `ResumeForm`, `ResumeCard`, `TopNav`). `TopNav` references the bundled asset at `assets/images/icon.png`.
- Icons: `components/ui/icon-symbol.tsx` maps SF Symbols to Material Icons for Android/web. If you add a new SF Symbol, add a mapping here to preserve cross-platform visuals.
- Sample data: `assets/sample-resume.json` is used by the demo screens for list and preview.

### Project conventions & gotchas

- Path alias: `@/` is mapped in `tsconfig.json` to the project root — prefer `@/` imports for consistency.
- TypeScript: `strict: true` — keep types precise and avoid `any` unless explicitly part of a small demo (some demo screens use `any`).
- Reanimated: `react-native-reanimated` is imported at app entry ([app/\_layout.tsx](app/_layout.tsx#L1)) — keep this top-level import to avoid runtime issues.
- File-based routes: adding/removing files under `app/` changes routes. Preserve the `(tabs)` group name unless intentionally restructuring the navigation anchor.
- Reset script: `npm run reset-project` uses `scripts/reset-project.js` to move the starter scaffolding into `/app-example` or wipe directories — be careful when running this.

### Developer workflow notes

- Start locally: `npm install` then `npm start` (or `npx expo start`). Use `npm run android|ios|web` to open specific platforms.
- Lint: `npm run lint` (uses `expo lint`).
- There is no test suite in this repo (no `test` script); add tests only when introducing non-trivial logic.

### Guidance for AI coding agents

- Make minimal, focused changes. Verify visual and platform differences by running on both web and a device/emulator when modifying UI or icons.
- When adjusting color or layout, prefer `useThemeColor` and themed components so the change respects light/dark modes.
- If you add symbols/icons, update `components/ui/icon-symbol.tsx` mapping to provide Android/web fallbacks.
- For routing work, check both [app/\_layout.tsx](app/_layout.tsx#L1) and [app/(tabs)/\_layout.tsx](<app/(tabs)/_layout.tsx#L1>) to understand how screens are anchored and presented.

If anything here is unclear or you'd like more examples (tests, CI, or lint rules), tell me which area and I'll expand or update this file.
