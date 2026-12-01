# SafeSpace

**An Android-first, privacy-first mobile safety companion.**

SafeSpace is being built to help people make sense of difficult online interactions, organise information they choose to keep, and understand their options without judgement or public shaming.

## Current prototype

- Expo + React Native + TypeScript foundation.
- Mobile navigation: Home, Evidence, Learn and You.
- Screenshot picker using the device photo library.
- Privacy and fairness messaging built into the user flow.
- Starter EAS profile configured to produce an installable Android APK.

## Not live yet

This is an early UI prototype, not a complete safety service. AI classification, authentication, encrypted cloud evidence storage, incident timelines, report export, creator analytics and trusted-contact features are not implemented. The screenshot review action explicitly tells users that AI is not connected. Do not treat the current app as a substitute for professional, legal or emergency help.

## Run locally

Requirements: Node.js LTS and an Android phone with Expo Go, or Android Studio.

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go. For a shareable Android APK, sign in to an Expo account and run:

```bash
npx eas-cli build --platform android --profile preview
```

EAS may ask to configure the Android application identifier and build credentials. Cloud build availability and free-tier limits are controlled by Expo.

## Product principles

- Private by default; user-controlled evidence.
- Context-aware review with uncertainty; no automatic accusations or legal verdicts.
- No scraping, platform-password collection, or public offender lists.
- No automatic police complaints or platform reports.
- Never upload intimate images, especially images involving minors.
- Essential safety features should remain free; personal data is not a business model.

## India: official reporting

The National Cyber Crime Reporting Portal is operated by the Government of India: https://cybercrime.gov.in/. SafeSpace is independent and does not submit complaints on a user's behalf.
