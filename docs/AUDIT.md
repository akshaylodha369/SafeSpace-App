# SafeSpace — Phase 0 repository audit

**Audit date:** 2026-12-01  
**Repository:** `akshaylodha369/SafeSpace-App`  
**Branch:** `main`  
**Inspected revision:** `ddb2c14d2d058ed0056eee39018b86e02bf6bba6`  
**Scope:** Inspected the complete tracked repository tree, all files under `app/` and `src/`, app/build configuration, package manifest, existing docs and GitHub workflows. This is a source audit; no Android device/emulator walkthrough was performed.

## 1. Executive summary

SafeSpace is currently an Expo SDK 53 + React Native 0.79 + React 19 + Expo Router + strict TypeScript prototype. Since the earlier audit at revision `1585270`, the app has gained an incident-centred local data model, a five-tab shell, a global help sheet, incident detail, a starter Academy and clearer feature-status disclosures.

The current build is useful as a **local prototype**, not as a production-grade digital safety or evidence-preservation product.

### What exists now

- Five tabs: Home, Review, Vault, Learn and Me.
- A global “Get help” sheet is included in the shared header on the primary screens.
- Incident records, attached text/link/screenshot references, notes, status and a local activity feed.
- A local AsyncStorage workspace with an attempted one-time migration from the earlier evidence key.
- A complaint-preparation form that creates an editable factual text draft.
- Five static Academy guidance panels.
- An in-app feature-status summary and clear notices that important security features are not implemented.
- Warm Ivory / Deep Ink / Safe Teal / Soft Coral design tokens; no violet/purple token is present.
- Render web preview deployment is live at https://safespace-preview.onrender.com.

### Most important gaps

- Evidence is **not securely preserved**: workspace JSON is in AsyncStorage, screenshot attachments are picker URI references, and neither encryption nor managed immutable file copies exist.
- No SHA-256 hashing or verification.
- No encrypted backup/restore, export-all or delete-all workflow.
- No actual contextual AI or offline pattern-check engine. Review currently captures and saves information; it does not analyse it.
- Complaint drafts are not linked to incidents/evidence, are not persisted and have no PDF export.
- No onboarding, Safety Circle, app lock, authentication, cloud sync or Android Share integration.
- Academy progress is not stored; no quizzes or self-check state.
- No automated unit tests, lint configuration, lockfile or Expo Doctor result.
- Accessibility and responsive desktop behaviour have not been verified.

## 2. Repository structure inspected

The tracked tree at the inspected revision contains:

- `.github/workflows/build-android-apk.yml`
- `.github/workflows/typecheck.yml`
- `.gitignore`, `README.md`, `app.json`, `babel.config.js`, `eas.json`, `package.json`, `tsconfig.json`, `vercel.json`
- `app/_layout.tsx`, `app/index.tsx`, `app/review.tsx`, `app/complaint.tsx`, `app/incident/[id].tsx`
- `app/(tabs)/_layout.tsx`, `index.tsx`, `review.tsx`, `vault.tsx`, `learn.tsx`, `profile.tsx`
- `src/components.tsx`, `src/theme.ts`, `src/evidence.ts`, `src/data/store.ts`
- `docs/AUDIT.md`, `ARCHITECTURE.md`, `DESIGN_SYSTEM.md`, `FEATURE_STATUS.md`, `OWNER_GUIDE.md)

The source tree currently has no `src/engine/`, `src/components/` directory, migrations, tests, `data/eval/`, i18n catalogue, privacy-policy draft, SECURITY.md, ENGINE_API.md, EVAL_RESULTS.md or PROACTIVE_SHIELD.md.

## 3. Screen-by-screen findings

### Home — `app/(tabs)/index.tsx`

**Works:** Reads a real summary from the local workspace; shows open-incident and evidence counts; lists up to three incidents; links to Review, Vault, Complaint preparation and Learn; has a first-use empty state.

**Gaps:** No recent activity section, unverified-evidence attention queue, backup date, daily tip or digest. The report shortcut opens a generic complaint form rather than a report linked to a selected incident. There is no onboarding.

### Review — `app/(tabs)/review.tsx`

**Works:** Accepts title, platform, optional account, URL, copied message, context and an optional gallery screenshot. Requests media permission only when the user chooses to attach an image. Requires a consent acknowledgement and saves an incident plus an evidence record locally.

**Gaps:** This is currently a capture form, not a semantic review. There is no AI, offline rules engine, OCR, phishing/link analysis, concern level, confidence, explanation or evaluation harness. Screenshots are not analysed. The selected screenshot is retained as a URI, not copied into app-managed storage. The UI does disclose that AI analysis is not performed.

**Data-model issue:** Each submission creates a new incident. There is no flow to add more evidence to an existing incident from Review.

### Vault — `app/(tabs)/vault.tsx`

**Works:** Lists local incidents, shows status/platform/evidence counts, opens incident detail and supports pull-to-refresh.

**Gaps:** No search, filters, sort, attachment management, redaction, hash verification, bundle export or secure backup. The vault is a list of incidents, not yet a robust evidence-management workspace.

### Incident detail — `app/incident/[id].tsx`

**Works:** Shows incident metadata, evidence text/link metadata, notes, status toggle, a local activity list and delete confirmation. Notes can be edited. Evidence rows can be removed.

**Gaps and correctness risks:**
- Activity is stored inside the same editable workspace JSON; it is not tamper-resistant or truly append-only.
- Deleting an incident briefly adds a deletion event to the in-memory object and then removes the incident, so that deletion event is not retained.
- Removing evidence removes the metadata row but does not delete the referenced image file.
- No chronological timeline based on user-entered “when it happened”.
- No evidence integrity state or hash.
- “Prepare report” opens a generic form and does not prefill the selected incident or its evidence.
- Several actions do not consistently expose accessibility labels/states.

### Complaint preparation — `app/complaint.tsx`

**Works:** Accepts platform, account, URL, approximate date/time, factual description and steps already taken. Builds a selectable text draft and opens the official Indian cybercrime portal. Copy correctly says the app does not submit a complaint. It distinguishes 112 and 1930 (financial cyber fraud only).

**Gaps:** Draft is transient screen state; not saved, incident-linked, versioned or linked to selected evidence. No PDF export/share. No guided evidence selection or preview. The under-18 guidance is general, not a serious-incident checkpoint before export (there is no export feature yet).

### Learn — `app/(tabs)/learn.tsx`

**Works:** Five bundled guidance panels cover account protection, boundaries, records, reporting and scams. The official reporting portal opens externally.

**Gaps:** Panels are static; no lesson detail, self-check, progress persistence, checklists with saved state, two-minute tip or account-specific security checklist. Content is English-only; no centralised Hindi/Hinglish string layer.

### Me — `app/(tabs)/profile.tsx`

**Works:** Transparently lists several unavailable security features and their status.

**Gaps:** No data export/delete-all, app lock, encrypted backup/restore, Safety Circle, notification preferences, language/accessibility controls, age preference or detailed privacy policy. One informational contact action attempts to open a blank mailto URI and is not a meaningful feedback workflow; consider removing it until a real destination exists.

### Shared help and components — `src/components.tsx`

**Works:** Shared Screen, Eyebrow, Heading, Panel, ActionButton, Tag, Field, EmptyState, HelpButton, HeaderActions and Divider. Help sheet offers India emergency 112, the official cybercrime portal, 1930 correctly labelled for cyber financial fraud only, and a trusted-adult reminder for younger users.

**Gaps:** Components remain in one file rather than a component directory. No shared ErrorState/retry, Banner, Toast, Skeleton, ConfirmDialog abstraction, TimelineItem, IntegrityBadge, ProgressStepper or responsive navigation primitives. Help sheet has no Safety Circle because contacts are not implemented. Not every interactive element consistently has accessibilityRole, accessibilityLabel and accessibilityState.

### Navigation and root config

**Works:** Expo Router root stack and five tabs are configured. Incident detail and complaint routes exist. Root route redirects to the tab group.

**Gaps:** No onboarding route, no nested incident workflow, no centralised modal/sheet navigation architecture and no verified Android hardware-back walkthrough. `SafeAreaProvider` exists, but individual screens do not consistently use safe-area insets. Wide web still uses the bottom-tab pattern; no desktop rail or two-pane layout.

## 4. Data and persistence

### Current data access

`src/data/store.ts` is the active data-access layer. It stores one JSON workspace document under `safespace.workspace.v2` using `@react-native-async-storage/async-storage`. It attempts to import older records from `safespace.evidence.v1` when the v2 key is absent.

Current types:
- Incident: id, title, platform, optional account, status, created/updated timestamps, notes, evidence array, activity array.
- EvidenceRecord: id, kind, title, platform, text content, optional image URI, optional source URL, optional happenedAt, addedAt and notes.
- Activity: id, type, label and timestamp.

### Storage risks

- AsyncStorage is not encrypted and is not an appropriate secure evidence store by itself.
- JSON parsing of an existing malformed v2 value can throw; there is no schema validation or corruption-recovery flow.
- There is no database or versioned migration framework; the `version: 2` field is a basic workspace marker.
- The older `src/evidence.ts` helper remains in the repository and writes the legacy key. It appears unused by current routes, but maintaining two persistence APIs risks divergent data.
- Image picker URIs point to files outside a SafeSpace-managed immutable evidence directory. They may become unavailable.
- Delete operations do not manage underlying file lifecycle.
- UTC ISO timestamps are stored for creation/activity, but user-entered occurrence time and timezone capture are not implemented in the UI.

No auth, cloud backend, AI endpoint, analytics, ad SDK or tracker dependency is configured in the inspected package manifest. The current Review form does not send user text or images to an AI service.

## 5. Dependency and configuration inventory

Versions declared in `package.json` (not a claim that each is the latest release):

| Package | Declared version | Role |
|---|---:|---|
| expo | ~53.0.0 | Expo SDK |
| react | 19.0.0 | UI runtime |
| react-native | 0.79.2 | Native UI |
| expo-router | ~5.1.0 | File-based navigation |
| expo-image-picker | ~16.1.4 | Screenshot selection |
| expo-status-bar | ~2.2.3 | Status bar |
| react-native-safe-area-context | 5.4.0 | Safe-area provider |
| react-native-screens | ~4.11.1 | Native screen integration |
| @expo/vector-icons | ^14.1.0 | Icons |
| @react-navigation/bottom-tabs | ^7.3.10 | Bottom tabs |
| @react-native-async-storage/async-storage | 2.1.2 | Local workspace JSON |
| expo-constants | ~17.1.6 | Expo constants |
| expo-linking | ~7.1.5 | External/deep links |
| expo-font | ~13.3.1 | Font support |
| expo-asset | ~11.1.5 | Asset support |
| query-string | ^7.1.3 | Query utility; no usage found in inspected app/src files |
| react-dom | 19.0.0 | Web renderer |
| react-native-web | ~0.20.0 | Web platform |
| @expo/metro-runtime | ~5.0.4 | Metro web runtime |
| @types/react | ~19.0.10 | React types |
| typescript | ~5.8.3 | TypeScript |

There is no package lockfile, ESLint/Prettier setup or test runner. Expo SDK/package compatibility has not been checked with `expo-doctor`; do not infer compatibility or obsolescence from the manifest alone.

## 6. Design, accessibility and responsiveness

### Design

- Current token palette in `src/theme.ts`: Warm Ivory `#F4F1E9`, Deep Ink `#172B2A`, Safe Teal `#176B63`, Soft Coral `#D98278`, plus supporting neutrals.
- No purple/violet token appears in the theme.
- Components and several screens still use inline colours and inline style objects.
- No verified WCAG contrast report exists.
- No custom font or Devanagari font/fallback test exists.
- No deliberate dark theme exists; app config is light, which is consistent with the current design.

### Accessibility

- Some buttons have a role and some icon-only controls have labels, but coverage is inconsistent.
- Field labels are visually present but are not consistently associated through accessibilityLabel.
- Text sizes are mostly fixed numeric values; 130% system font scaling has not been verified.
- No screen-reader, keyboard focus-order, reduced-motion or colour-independent status audit has been run.
- 48dp minimum targets are not consistently proven across every control.

### Responsive layout

- Most routes use single-column ScrollViews and panels.
- Some shared content has a max width, but the screens do not have a full desktop layout system.
- No verification at 360, 412, 768 or 1280 px is recorded.
- No tablet/laptop rail, two-pane incident detail or desktop-specific vault navigation exists.

## 7. Build and CI verification

### Verified in this audit

- GitHub Actions TypeScript check for revision `ddb2c14d2d058ed0056eee39018b86e02bf6bba6`: **completed / success**. Run: https://github.com/akshaylodha369/SafeSpace-App/actions/runs/46680271898
- Render service `safespace-preview`: not suspended; latest deployment for the inspected revision is **live**. Deploy: `dep-dc7eh9om7kps73e4fji0`.
- Render's configured build command is `npm install && npx expo export --platform web`; the live deployment indicates that the configured web build/deploy completed.

### Not verified

The available GitHub/Render repository integrations can inspect source and remote CI/deploy status, but do not provide an interactive local Node/Android device environment for this audit. Therefore the following were not run directly here:

- `npx expo-doctor`
- ESLint (no lint script/config exists)
- Unit tests (no test script or test files exist)
- Android emulator/device UI walkthrough
- Screen reader, large-font, permission-denial and simulated-storage-failure tests
- Browser interaction testing at the requested breakpoints

Do not treat a successful TypeScript workflow or Render web deployment as proof that every screen works correctly on Android.

## 8. Recommended next steps (aligned with the locked roadmap)

1. Phase 1 foundation: fix stale documentation, add onboarding and responsive/accessibility foundations, centralise components, remove the unused legacy persistence API after safe migration validation, and harden malformed-storage/error handling.
2. Phase 2 Vault + SHA-256: adopt managed original-file copies, hashing known-vector tests, verification and accurate activity records.
3. Phase 3 encrypted backup/recovery: select and review a maintained crypto library and versioned backup format before implementing it.
4. Phase 4 complaint assistant + PDF: persist incident-linked report drafts, select evidence and export a factual PDF.
5. Phase 5 review engine: pure TypeScript offline rules, privacy/consent boundaries, scam checker and a genuinely human-reviewed evaluation set. Do not market it as AI.
6. Phase 6 Android Share: implement behind a development build and label device verification honestly.
7. Phase 7 Proactive Shield: keep non-functional monitoring controls out of the UI; publish a feasibility/policy explainer only.
8. Phase 8 Academy depth and smaller tools: persisted progress, account checklists and optional local tips.

## 9. Audit conclusion

The current build is a meaningful step beyond the earlier flat evidence prototype: it now has incident records, a five-tab structure, shared help and a clearer local-first experience. However, its most sensitive promise—reliable, private preservation of evidence—is not yet fulfilled. The next engineering priority should be trustworthy data/file handling and integrity, not adding decorative screens or implying that AI, encryption or backup already exists.
