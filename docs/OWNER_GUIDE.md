# SafeSpace owner guide

## Preview
https://safespace-preview.onrender.com  
Repository: https://github.com/akshaylodha369/SafeSpace-App

Render builds with `npm install && npx expo export --platform web` and publishes `dist`.

## Quality checks
`npm run typecheck`, `npm test`, `npm run eval`, `npx expo export --platform web`, `npx expo-doctor`. GitHub Actions runs these on pushes to main.

## Android APK
The GitHub Actions workflow builds a release APK. Open Actions → Build Android APK → select the latest successful run → download the APK artifact. A CI APK is not the same as a verified device test. EAS alternative: `npx eas-cli build --platform android --profile preview`.

## Backup
Open Me → Encrypted backup & recovery. Use a unique passphrase of at least 12 characters. Save the generated file in a safe place. If you forget the passphrase, nobody can recover the encrypted backup. Restore currently replaces the local workspace; it does not merge. Do not rely on this as the only backup until you have tested a full create/restore cycle on your Android phone.

## Data storage
Android stores the incident workspace in SQLite; web preview uses AsyncStorage. Neither is encrypted at rest. New screenshots are copied to app-managed storage and hashed. Old records may still point to the original gallery URI. Keep independent copies of important evidence. Deleting in-app records does not recall files you already shared or exported.

## Important limitations
No remote AI endpoint, cloud account, OCR, Android Share receiver, app lock or Proactive Shield is configured. The Review screen uses a small offline rules engine, not AI. SafeSpace does not submit complaints or give legal advice. Do not store intimate images, especially images involving minors.

## Remote AI
No endpoint is configured. Never paste provider API keys into the app bundle. Any future remote review must be server-side, explicit opt-in, explain exactly what is sent and avoid content logging.
