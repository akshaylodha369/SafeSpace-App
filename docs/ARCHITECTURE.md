# SafeSpace architecture

## Runtime and navigation
Expo SDK 53, React Native, TypeScript and Expo Router. Five tabs: Home, Review, Vault, Learn and Me. Incident detail and complaint preparation are stack routes.

## Current persistence
The active incident repository remains a version-2 JSON workspace in AsyncStorage. It attempts a one-time migration from the older evidence key. This is not SQLite and is not encrypted. The next safe migration must preserve existing records and validate every row before deleting the source key. Do not remove the legacy data until migration is tested on device.

## Review engine
`src/engine/index.ts` is pure TypeScript and offline. It returns a conservative Basic Pattern Check result; no AI endpoint exists. Evaluation seed data is synthetic. A remote adapter must be server-side, consent-gated and content-log-free.

## Integrity and backup
`src/data/integrity.ts` calculates SHA-256 over supplied bytes or UTF-8 text. Hashes detect byte changes only; they do not establish authenticity. `src/backup/crypto.ts` defines a versioned AES-256-GCM envelope with PBKDF2-SHA256 key derivation. Treat the helper as experimental until tests pass on Android and web; never overwrite the only source data during restore.

## Report export
`src/data/report.ts` builds a user-reviewed incident PDF and opens the system share sheet. It does not submit a complaint. Evidence hashes are shown only when a record has a hash.

## Known limitations
No SQLite relational schema, managed immutable original-file lifecycle, tested encrypted backup UI, app lock, Safety Circle UI, Android Share receiver, OCR, Proactive Shield, remote AI endpoint or cloud account is claimed complete.
