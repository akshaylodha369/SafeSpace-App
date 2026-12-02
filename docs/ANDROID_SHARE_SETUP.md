# Android share-to-review setup

- Expo SDK 53 uses `expo-share-intent` v4.x.
- Android accepts shared text/URLs and images (`text/*`, `image/*`).
- iOS receiving is intentionally disabled in this release.
- The native bridge routes incoming shares to `/share-review`.
- The share screen shows the content first. Nothing is analysed or saved until the user continues into Review and chooses the relevant action.
- The web preview does not implement native share intents.
- A new Android APK is required because intent filters are part of the native Android manifest.

## Device verification checklist

1. Build and install a new APK from the `safespace-product-phase-1` branch.
2. In a browser, share selected page text or a URL to SafeSpace.
3. In Gallery/Photos, share one image to SafeSpace.
4. Confirm SafeSpace opens the review confirmation screen.
5. Confirm Discard returns to Home without saving anything.
6. Confirm Continue to Review pre-fills the content and the user can run a check and explicitly save it.
7. Confirm unsupported file types show a safe empty state and are not silently stored.
