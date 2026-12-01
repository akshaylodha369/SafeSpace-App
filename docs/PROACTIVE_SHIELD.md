# Proactive Shield — feasibility note

**Status: Not implemented.** SafeSpace does not monitor other apps, read notifications, watch clipboard contents in the background or intercept messages.

## Safer feasible options

1. User-initiated share-to-check: receive content only after the user chooses Share and selects SafeSpace. This is the preferred direction for a first release.
2. User-triggered clipboard check: read clipboard only after a visible user action and explain what will be read.
3. Notification listener: technically possible on Android with explicit special access, but highly sensitive. It can expose private content from many apps and may trigger Google Play policy review. Do not implement without a documented necessity, narrow scope, prominent disclosure, consent, and policy/legal review.

## Recommendation
Ship user-initiated capture and offline checks first. Do not present background monitoring as a toggle or promise protection that the OS does not permit. Any Play Store release needs policy review and testing on real devices.
