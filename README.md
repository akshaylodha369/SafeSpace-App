# SafeSpace

**A private, user-controlled space to understand difficult online interactions and organise personal records.**

SafeSpace is being developed as a focused personal workspace:

- **SafeSpace Personal** — a private place to review selected online interactions, organise records and decide what action to take.

## Preview

The current web preview is published from the `safespace-platform-rebuild` branch:
https://safespace-platform-preview.onrender.com

This is an early product build, not a complete safety or moderation service.

## Current build status

### Working in this branch

- Expo + React Native + TypeScript application foundation.
- Personal safety workspace and private incident-record features from the initial prototype.
- Responsive mobile-first navigation for Home, Review, Records, Learn and Profile.

### Not implemented yet

- Official social-platform account connections or automatic comment ingestion.
- Cloud accounts, team workspaces, sync, or server-side storage.
- Production AI analysis, multilingual model evaluation, or sentiment/topic analytics.
- Automated moderation, blocking, reporting, or publishing actions.
- Production-grade security review and independent accessibility/device testing.

Do not treat the current build as an emergency service, legal adviser, or automatic moderation system. Features marked as future work must not be represented as live integrations.

## Product principles

- Private by default; user-controlled data and actions.
- No scraping, platform-password collection, or unauthorised account access.
- No automatic accusations, moderation, police complaints, or platform reports.
- Human review before decisions that affect people or communities.
- Clear distinction between local rule-based helpers and future AI capabilities.
- Avoid collecting sensitive personal information; never upload intimate images, especially images involving minors.
- Essential safety features should remain free; personal data is not a business model.

## Run locally

Requirements: Node.js LTS and an Android phone with Expo Go, or Android Studio.

```bash
npm install
npm run typecheck
npm test
npm run build:web
```

For a shareable Android APK, sign in to an Expo account and run:

```bash
npx eas-cli build --platform android --profile preview
```

Cloud build availability and free-tier limits are controlled by Expo.

## India: official reporting

The National Cyber Crime Reporting Portal is operated by the Government of India: https://cybercrime.gov.in/. SafeSpace is independent and does not submit complaints on a user's behalf.
