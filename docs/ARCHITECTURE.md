# SafeSpace architecture (current build)

## Runtime
Expo SDK 53, React Native, Expo Router and TypeScript. The same route tree is used for Android and the web export.

## Navigation
- Tabs: Home, Review, Vault, Learn and Me.
- Incident detail: `app/incident/[id].tsx`.
- Complaint preparation: `app/complaint.tsx`.
- Global help sheet: `HelpButton` in `src/components.tsx`.

## Local data
`src/data/store.ts` is the current workspace data-access layer. It stores a version-2 workspace JSON document in AsyncStorage under `safespace.workspace.v2`. On first access it attempts a one-time import from the older `safespace.evidence.v1` array.

Entities:
- Incident: title, platform, optional account, status, notes, created/updated timestamps.
- EvidenceRecord: kind, title, platform, text content, optional URL and optional image picker URI.
- Activity: local event label, type and timestamp.

This is a transitional implementation. The original brief calls for SQLite, migrations and app-managed file storage. Those are not present yet. AsyncStorage is not encrypted or tamper-resistant. Screenshot URIs are references to files selected elsewhere, not immutable copies managed by SafeSpace.

## Security boundaries
- No authentication or cloud backend.
- No AI endpoint and no external AI transmission.
- No SHA-256 calculation or integrity verification.
- No encrypted backup/restore.
- No automated reporting or platform submission.
- The app does not claim that hashes or local timestamps prove authenticity.

## Planned next architecture steps
1. Move workspace data to expo-sqlite with versioned migrations and repository tests.
2. Copy original evidence into app-managed storage and verify file lifecycle.
3. Add SHA-256 over original file bytes, store algorithm and byte length, and add known-vector tests.
4. Design authenticated encrypted backup using a maintained crypto implementation, with restore preview and user-controlled passphrase.
5. Add persisted report drafts and PDF export.
6. Add contextual review only behind explicit consent and a backend proxy that never logs submitted content.
