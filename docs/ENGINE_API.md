# SafeSpace Review Engine API

## Current adapter

`analyzeText(input)` in `src/engine/index.ts` is a pure TypeScript function. Input includes text and optional language/context/platform hints. Output schema version 1 includes category, concern level, reasons, contextual caveats, uncertainty, confidence, next steps, engine/version and `textLeftDevice: false`.

The adapter is named **Basic Pattern Check**. It is offline and rules-based, not a language model. It supports a small set of English, Roman-script Hinglish and Devanagari phrases; it cannot reliably understand all slang, dialects, sarcasm, coded language or conversation context. Prefer Unclear over a confident guess.

## Future HTTP adapter

A future server endpoint should accept only validated JSON, enforce a small request body limit, apply request timeouts/rate limits, return the same versioned schema, and never log message text or screenshots. No API key may be shipped in the mobile bundle. Before any remote request, the app must show the exact data being sent and obtain a separate opt-in consent; users must be able to permanently opt out. The endpoint is not deployed.

## Legal and safety boundary

Results are prompts for reflection, not legal findings, diagnoses or proof. A real system requires independent human-labelled evaluation across languages and contexts before wider use.
