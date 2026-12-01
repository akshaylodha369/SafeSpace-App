# SafeSpace repository audit

**Audit date:** 2026-12-01  
**Repository:** `akshaylodha369/SafeSpace-App`  
**Branch inspected:** `main`  
**Inspected revision:** `1585270f42d736c2e8762085705078ad30fe0d30`  
**Scope:** Source inspection of every tracked application/configuration file surfaced in the repository tree. No code was changed as part of this audit.

## 1. Executive summary

The repository is a small Expo Router + React Native + TypeScript prototype. It has a coherent starter visual palette and a few usable local flows, but it is not yet the incident-centered SafeSpace product described in the implementation brief.

The most important current-state facts:

- The app currently has **four** bottom tabs: Home, Evidence, Learn and You. There is no Review tab.
- The review screen is a **local evidence-capture form**, not an AI interaction review. It explicitly says AI classification is not connected.
- Evidence records are JSON stored in AsyncStorage. The selected screenshot is stored as a URI reference; the app does not copy the original image into its own managed evidence directory.
- There is no Incident entity, incident detail hub, timeline, activity log, report-draft model, SHA-256 integrity verification, encryption, backup/restore, or PDF export.
- Complaint preparation is an editable text preview with a link to the official portal. It does not export a PDF or submit a complaint.
- Academy contains four static guidance panels. It has no lesson-detail flow, progress tracking, quizzes or persisted completion state.
- Profile is a static transparency page, not an interactive settings/data-management area.
- There is no onboarding flow or persistent “Get help now” action.
- The existing UI is mostly a single-column collection of panels. A real responsive desktop information architecture has not been implemented.

This is an honest early prototype and should be treated as such. Do not describe it as a complete digital safety service.

## 2. Repository structure

Tracked files at the inspected revision:

- `.github/workflows/build-android-apk.yml`
- `.github/workflows/typecheck.yml`
- `.gitignore`
- `README.md`
- `app.json`
- `app/_layout.tsx`
- `app/index.tsx`
- `app/(tabs)/_layout.tsx`
- `app/(tabs)/index.tsx`
- `app/(tabs)/learn.tsx`
- `app/(tabs)/profile.tsx`
- `app/(tabs)/vault.tsx`
- `app/complaint.tsx`
- `app/review.tsx`
- `babel.config.js`
- `eas.json`
- `package.json`
- `src/components.tsx`
- `src/evidence.ts`
- `src/theme.ts`
- `tsconfig.json`
- `vercel.json`

There is no `src/data/` layer, no migrations, no tests, no ESLint/Prettier configuration, no lockfile, no i18n/string catalogue, no onboarding route, and no docs directory at this revision.

## 3. Screen-by-screen audit

### Home — `app/(tabs)/index.tsx`

**Actually works:**
- Displays SafeSpace introduction and the current local-first/prototype messaging.
- Routes to Review, Vault, Complaint preparation and Learn.
- The review CTA opens `/review`.

**Limitations:**
- No incident list, recent activity, backup status, attention queue or real user-data summary.
- The toolkit links are navigation shortcuts, not incident-aware actions.
- No persistent help action.
- No first-run empty state or onboarding.
- No responsive desktop rail/two-pane layout.

### Evidence tab — `app/(tabs)/vault.tsx`

**Actually works:**
- Reads evidence records from the AsyncStorage helper.
- Refreshes when the tab receives focus and supports pull-to-refresh.
- Displays title, platform, date, image preview, URL and notes.
- Offers deletion with a confirmation dialog.
- Routes to the Review form to add a record.

**Limitations and risks:**
- It is a flat evidence list, not an incident list or incident detail hub.
- No search, filter, sort, grouping or timeline.
- No append-only activity history.
- No SHA-256 hash or integrity verification.
- No export/share bundle or redaction.
- Deleting a record removes its AsyncStorage row but does not explicitly delete the referenced image file.
- The image is retained as a picker URI, not copied into a managed app evidence directory. URI persistence and file lifetime are therefore not guaranteed by this data layer.
- The storage helper catches read/parse errors and returns an empty array, which can make a storage failure look like a genuinely empty vault.
- No file-size handling, malformed-record validation or storage migration.
- The UI says app storage is local and not encrypted/backed up; this is accurate for the current implementation.

### Review — `app/review.tsx` (currently a modal route, not a tab)

**Actually works:**
- Requests media-library permission when the user chooses an image.
- Lets the user choose a screenshot and enter a title, platform, URL, copied comment and surrounding context.
- Requires a consent checkbox before saving.
- Saves a record through `saveEvidence` and offers navigation to the Vault.
- Displays clear copy stating that AI classification is not connected and that the record is local-only.

**Limitations:**
- No text analysis, contextual AI, rule-based pattern check, OCR or review result.
- Screenshot images are attached as references; the app does not analyse their contents.
- No explicit method/result/uncertainty output because no analysis engine exists.
- The consent wording is a basic acknowledgement, not a full data-processing consent flow.
- It saves a flat evidence record, not evidence linked to an incident.
- No validation for URL formats, platform selection or maximum input size.

### Complaint preparation — `app/complaint.tsx`

**Actually works:**
- Accepts platform, account, link, date/time, event details and steps already taken.
- Builds a factual editable text draft from the entered fields.
- Opens the National Cyber Crime Reporting Portal.
- Clearly says SafeSpace does not submit complaints and includes the emergency/1930 distinction.

**Limitations:**
- The draft is not linked to an Incident or Vault evidence.
- No structured report model or version history.
- No guided evidence selection, chronology preview or PDF export.
- No save-draft persistence; leaving the screen loses the current form state.
- No under-18 serious-incident gate before export (there is no export flow yet).

### Learn — `app/(tabs)/learn.tsx`

**Actually works:**
- Displays four static guidance topics.
- Opens the official National Cyber Crime Reporting Portal.
- Provides basic safety wording.

**Limitations:**
- The lesson panels are not interactive lesson-detail routes.
- No reading progression, key-takeaway checklist, self-check, completion state or local progress persistence.
- No English/Hindi string layer.
- The content is a starter set, not a complete 3–5 minute Academy curriculum.

### You/Profile — `app/(tabs)/profile.tsx`

**Actually works:**
- Shows accurate high-level statements that local evidence, cloud backup, account login and several advanced features are limited/not implemented.

**Limitations:**
- Static transparency content only.
- No data export/delete-all controls, app lock, backup/restore, Safety Circle, notification settings, language/accessibility settings or feature-status detail page.
- No age preference setting.
- No actual account feature; the copy correctly says no account is connected.

### Root navigation — `app/_layout.tsx`, `app/(tabs)/_layout.tsx`, `app/index.tsx`

- Expo Router is configured with a root stack and four tabs.
- Review and Complaint are modal stack routes.
- The root route redirects directly to the tabs; there is no onboarding.
- No Safety Help sheet or global emergency/help action.
- Android back behavior has not been device-tested.
- The tab layout has no wide-screen sidebar/rail.
- `app.json` sets `userInterfaceStyle` to `dark`, while the current screens and root stack use a light ivory surface. This configuration and actual screen appearance are inconsistent and should be reconciled in the redesign.

## 4. Components and design system

### `src/components.tsx`

Contains four small shared primitives:

- `Eyebrow`
- `Panel`
- `ActionButton`
- `Tag`

They provide basic styling but not the component system required by the brief. There are no shared text fields, text areas, list rows, status badges, empty/error states, banners, dialogs/sheets, toasts, skeletons, timeline items, integrity indicators, steppers or responsive screen containers.

Some components and screen controls have incomplete accessibility metadata. `ActionButton` declares button role, but most `TouchableOpacity` controls do not consistently expose labels, roles and states.

### `src/theme.ts`

The file defines a compact palette using Warm Ivory, Deep Ink, Safe Teal, Soft Coral and supporting colours. No purple/violet token is present in this file.

However:
- There is no semantic token system for all UI states, spacing, radii, typography, motion or elevation.
- Contrast ratios have not been formally calculated.
- There is no dark-theme implementation, despite the app config requesting dark UI style.
- There is no typography/font setup or explicit Devanagari fallback.
- Several screen components use inline colour values rather than semantic tokens.

## 5. Data persistence and privacy

### Current persistence

- Package dependency: `@react-native-async-storage/async-storage` version `2.1.2`.
- Key: `safespace.evidence.v1`.
- Shape: one JSON array of `EvidenceItem` records.
- Fields: `id`, `title`, `platform`, `date`, `url`, `notes`, `imageUri`, `createdAt`.
- No database, relational model, migration system, incident model, activity log or report model exists.
- No app-managed original-file storage layer exists.
- No encryption or backup mechanism exists.

### Privacy observations

- No analytics, advertising SDK or crash-reporting SDK appears in the package manifest.
- No login/authentication backend is configured.
- The review form does not currently send text or images to an AI service.
- Media permission is requested at the moment the user chooses a screenshot, rather than on initial launch.
- The app's UI warns that local records are not encrypted or backed up. Preserve this honesty until secure storage is actually implemented.

## 6. Dependency inventory

Versions read from `package.json` (these are repository-pinned declarations, not a claim that each is the latest available version):

| Package | Declared version | Current role |
|---|---:|---|
| expo | ~53.0.0 | Expo SDK |
| react | 19.0.0 | UI runtime |
| react-native | 0.79.2 | Native UI |
| expo-router | ~5.1.0 | File-based navigation |
| expo-image-picker | ~16.1.4 | Screenshot selection |
| expo-status-bar | ~2.2.3 | Status bar |
| react-native-safe-area-context | 5.4.0 | Safe-area support |
| react-native-screens | ~4.11.1 | Native screen integration |
| @expo/vector-icons | ^14.1.0 | Ionicons and other icon sets |
| @react-navigation/bottom-tabs | ^7.3.10 | Bottom-tab dependency |
| @react-native-async-storage/async-storage | 2.1.2 | Local JSON persistence |
| expo-constants | ~17.1.6 | Expo constants |
| expo-linking | ~7.1.5 | Deep links |
| expo-font | ~13.3.1 | Font loading dependency |
| expo-asset | ~11.1.5 | Asset support |
| query-string | ^7.1.3 | URL/query utility (no direct usage confirmed in inspected app files) |
| react-dom | 19.0.0 | Web renderer |
| react-native-web | ~0.20.0 | Web support |
| @expo/metro-runtime | ~5.0.4 | Metro web runtime |
| @types/react | ~19.0.10 | TypeScript types |
| typescript | ~5.8.3 | TypeScript compiler |

The repository has no lockfile, so a clean install may resolve different compatible transitive versions over time. A lockfile should be added after dependency decisions are made. Dependency freshness and Expo SDK compatibility have **not** been checked with Expo Doctor in this audit.

## 7. Controls that are static, incomplete or absent

- Academy lesson panels: display-only; no lesson action or progress.
- Profile privacy rows: informational only.
- Home safety-toolkit rows: navigation shortcuts only; they do not represent incident-specific workflows.
- Complaint draft: selectable text preview only; no save/export/PDF.
- Review: saves evidence; does not perform analysis.
- Vault delete: deletes the record row; no append-only deletion event and no managed-file deletion.
- No visible controls exist yet for backup, restore, app lock, Safety Circle, redaction, integrity verification, incident timeline, share integration or proactive monitoring.
- No visible help-now action exists.
- No onboarding controls exist.

## 8. Accessibility and responsive-layout findings

Source inspection shows:
- Some controls have accessibility roles/labels, but coverage is inconsistent.
- Several icon-only actions rely on surrounding context; labels and state are not systematic.
- No explicit reduced-motion strategy exists.
- No large-font/Dynamic Type audit exists.
- No documented 48dp target-size audit exists.
- No screen-reader walkthrough or device test evidence is present.
- Layouts are mostly single-column ScrollViews with fixed horizontal padding and card/panel groupings.
- No tablet/laptop rail, split-pane Vault, max-width content container or breakpoint-specific composition exists.
- Responsive behavior at 360, 412, 768 and 1280 pixels has not been verified.

## 9. Build, typecheck and test baseline

**Not executed during this source-only repository audit.** The GitHub file inspection connection can read repository contents but does not provide a local Node/Android build environment. Therefore no success claim is made for these commands:

- `npm install`
- `npx tsc --noEmit`
- `npx expo export --platform web`
- `npx expo-doctor`
- Unit tests (no test script or test files are present in the inspected tree)
- Linter (no lint script/config is present)

There is a GitHub Actions TypeScript workflow that runs `npm install` and `npm run typecheck` on pushes and pull requests to `main`. The workflow definition itself is present; its latest run result was not inspected here.

There is also a workflow that prebuilds Android and runs Gradle to create an APK. Its success on the current revision has not been verified.

## 10. Recommended implementation sequence

1. Resolve the design/product structure first: five tabs (Home, Review, Vault, Learn, Me), global Get Help entry point, onboarding, and Incident as the central entity.
2. Establish the design tokens and reusable component system; reconcile light/dark app configuration; add accessibility and responsive layout foundations.
3. Introduce a versioned data-access layer and migration path. Move from a flat evidence JSON array to incidents, evidence, activity, report drafts and review results.
4. Make evidence file handling reliable: copy originals into app-managed storage, validate metadata, handle deletion correctly, and keep storage failures distinct from empty results.
5. Add SHA-256 integrity checks and activity logging with tests.
6. Add user-controlled encrypted backup/restore only with a maintained cryptographic library and a reviewed file format.
7. Add incident-linked complaint drafts and PDF export.
8. Add a clearly labeled on-device basic pattern check; contextual AI remains unavailable until a secure endpoint and explicit consent flow are configured.
9. Implement or document native-development-build requirements for Android share integration.
10. Keep Proactive Shield as a non-interactive research/roadmap item until a privacy-preserving, policy-compliant implementation is verified.
11. Expand the Academy into actual offline lessons and persisted progress.

## 11. Known discrepancies from the implementation brief

- The brief assumes a five-tab navigation shell; current app has four tabs.
- The brief describes Review as a primary destination; current Review is a modal route.
- The brief proposes SQLite and app-managed file storage; current implementation uses AsyncStorage and picker URI references.
- The brief assumes incident-centered records; current implementation has only flat evidence items.
- The brief asks for onboarding and global help; neither exists.
- The brief's advanced security, backup, AI, report export and Android share requirements are not present in the current code.

**Audit conclusion:** retain Expo + React Native + Expo Router + TypeScript. No technical blocker is visible from source inspection that justifies replacing the stack. Proceed with the redesigned product architecture in small build-verified phases. Do not start security-critical backup/crypto work until the data/file architecture and tests are in place.
