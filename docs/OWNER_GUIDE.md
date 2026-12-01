# SafeSpace owner guide

## Preview
https://safespace-preview.onrender.com

Render command: `npm install && npx expo export --platform web`; publish directory: `dist`.

## Local development
Install Node.js LTS, then run `npm install`, `npm run typecheck`, `npm test`, `npm run eval` and `npm run build:web`.

## Android APK
The repository contains a GitHub Actions APK workflow. Open Actions → Build Android APK → Run workflow, then download the artifact from the completed run. The artifact is a CI build, not proof of real-device verification. EAS alternative: `npx eas-cli build --platform android --profile preview`.

## Important limitations
Incident data still uses local AsyncStorage JSON and is not encrypted. No account/cloud sync or remote AI is configured. Do not rely on the experimental backup helper until the automated round-trip tests and Android verification pass. Keep independent copies of important records. Never store intimate images. SafeSpace does not submit complaints or give legal advice.

## Remote AI
No remote endpoint is configured. Do not paste provider keys into the mobile app. A future endpoint must be deployed server-side, consent-gated and must not log message content.
