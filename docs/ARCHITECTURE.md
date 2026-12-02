# SafeSpace architecture

## Runtime and navigation
Expo SDK 53, React Native, TypeScript and Expo Router. Five tabs: Home, Review, Vault, Learn and Me. Incident detail and complaint preparation are stack routes. First-run onboarding is stored locally and can be skipped.

## Android share-to-review

Android uses `expo-share-intent` (SDK 53-compatible v4) to register text and image share targets. A native bridge forwards incoming content to a consent-first review screen. Nothing is analysed or saved automatically; the user chooses whether to continue into Review. This requires a rebuilt Android binary and has not yet been verified on a physical device. The web preview intentionally uses a no-op bridge.

## Persistence
Android uses Expo SQLite database `safespace.db` with a versioned `PRAGMA user_version` migration and a workspace table. The initial migration imports the existing v2 AsyncStorage workspace or the older evidence list if the SQLite row does not exist. The AsyncStorage source is deliberately retained as a rollback copy; after migration it may become stale. The current SQLite table stores a versioned workspace JSON payload in one row rather than fully normalised incident/evidence/activity tables.

Web preview uses AsyncStorage because the app's web target is kept compatible with the current static Render export. Neither store is encrypted at rest.

## Evidence files and integrity
New screenshot captures are copied into app-managed documents storage before the record is saved. SHA-256 is calculated over the copied original file bytes. Text records separately hash their UTF-8 text content. Incident detail can recompute both types and logs the verification action. Deleting a record attempts to delete its managed screenshot copy. Older screenshot URI references are not retroactively copied or hashed.

Hashes detect byte changes; they do not prove origin, authenticity, date of creation or legal admissibility. The activity feed is local workspace data and is not tamper-proof.

## Backup
A versioned envelope uses AES-256-GCM with a 256-bit PBKDF2-SHA256-derived key (310,000 iterations), random 16-byte salt and random 12-byte nonce. The user passphrase is not stored. Restore decrypts and validates the workspace before replacing current records. Merge restore is not implemented. Device round-trip testing is still required before relying on this feature as the only backup.

## Reports
The incident PDF helper produces a user-reviewed incident summary and evidence index, then uses the system share sheet. It does not submit complaints. The guided complaint form can be opened from an incident and prefills platform, account, notes, and evidence references. The user must review and edit the draft; SafeSpace does not submit it.

## Assistant

The app mounts a movable assistant globally. It can explain core screens and route users to them, use platform speech recognition with explicit permission, and read replies aloud. The web server exposes a rate-limited `/api/assistant` proxy; provider credentials remain server-side. The assistant falls back to local guidance when the provider is unavailable. It does not create incidents, alter evidence, delete records or submit external complaints on the user's behalf.

## Review engine
`src/engine/index.ts` is pure TypeScript and offline. It returns a conservative Basic Pattern Check result and a suspicious-message red-flag list. It is not an AI model. The evaluation set contains 160 synthetic examples; metrics are not representative of real users.

## Known limitations
The server-side AI assistant proxy is implemented, but it remains inactive until a provider key is configured and a live request is verified. OCR, Proactive Shield, app lock, authentication, cloud sync, redaction tool, report version history and desktop navigation rail are not implemented. Android share receiver, encrypted backup/restore and native voice features require physical-device verification. Safety Circle contacts and Academy progress are local helpers/UI. Accessibility and Android device behaviour still need manual verification.
