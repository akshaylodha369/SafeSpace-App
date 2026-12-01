# SafeSpace Basic Pattern Check

Pure TypeScript, offline-only pattern helper. No React, Expo, network or model dependency. It is deliberately conservative and returns Unclear when no useful pattern is found. It is not an AI classifier, legal assessment or safety guarantee. Do not use its output as the sole basis for a high-stakes decision.

Input/output contract is versioned in `src/engine/index.ts`. Future remote analysis must be an explicit opt-in adapter, must disclose exactly what leaves the device, must not log user content, and must be behind a server endpoint. No remote adapter is configured in this release.
