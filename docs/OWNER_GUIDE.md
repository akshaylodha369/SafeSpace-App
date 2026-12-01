# SafeSpace owner guide

## Preview
Web preview: https://safespace-preview.onrender.com  
GitHub: https://github.com/akshaylodha369/SafeSpace-App

Render builds the web export with:

```bash
npm install
npx expo export --platform web
```

Published directory: `dist`.

## Android APK
The repository includes an EAS preview profile. With an Expo account and EAS CLI configured:

```bash
npx eas-cli build --platform android --profile preview
```

The EAS service controls current build quotas and availability. A native development build is required for future Android share integration.

## Important
This version stores workspace data locally using AsyncStorage. It does not encrypt or back up records. Screenshot URI references are not guaranteed to persist. Keep independent copies of important information. Do not save intimate images. SafeSpace does not submit complaints or provide legal advice.

## Current owner action
No AI endpoint, cloud account, backup passphrase or third-party API key is required for the current build. Do not put private API keys in the app bundle.
