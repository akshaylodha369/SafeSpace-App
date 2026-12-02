# SafeSpace AI assistant setup

The web preview includes server-side AI endpoints at `POST /api/assistant` (task-aware text analysis) and `POST /api/media-analysis` (user-selected screenshot OCR and visual safety review). Provider keys are never placed in the browser bundle.

## Render environment variables

Set these on the `safespace-scifi-ai-preview` web service:

- `OPENAI_API_KEY` — secret API key for an OpenAI-compatible chat-completions provider.
- `OPENAI_MODEL` — optional model name; defaults to `gpt-4o-mini`.
- `OPENAI_BASE_URL` — optional chat-completions endpoint; defaults to `https://api.openai.com/v1/chat/completions`.
- `OPENAI_VISION_MODEL` — optional vision-capable model for screenshot analysis; defaults to `gpt-4o-mini`.

After saving environment variables, trigger a new deploy. Do not commit keys to GitHub or put them in `EXPO_PUBLIC_*` variables.

## Privacy and safety

- The web assistant sends the current conversation context and current screen name to the configured provider only when a user sends a message.
- The server does not intentionally store prompts or provider responses.
- Text and image analysis requests are limited to 12 per minute per server-observed client address; request bodies are capped.
- The local feature guide remains available when the provider is not configured or temporarily unavailable.
- Do not enter passwords, OTPs, financial credentials, intimate images or unnecessary identifying details.
- The assistant provides guidance, not legal advice. It cannot submit external complaints, identify anonymous people, prove evidence origin, or guarantee legal admissibility.
- The provider's own data handling and retention terms still apply. Review them before enabling the service for real users.

## Current limitations

- The web preview uses the same-origin API route. A native Android/iOS build needs `EXPO_PUBLIC_API_BASE_URL` configured to point to the deployed API.
- Voice input uses the platform speech-recognition service after an explicit permission prompt. Read-aloud uses Expo Speech on web and native platforms.
- On-device recognition is requested when the platform reports support. Otherwise the browser or system speech provider may process audio under its own terms; users can keep using text instead.
- AI tasks include safety review, incident-summary drafting, complaint drafting, on-demand proactive checks and human-reviewed community moderation suggestions.
- Screenshot OCR and visual safety review require a vision-capable model and are advisory; they are not forensic deepfake detection or identity attribution.
- Assistant actions currently navigate to app screens; incident creation, evidence changes, deletion and external submissions are not automated.
- A live provider response must be tested after the server key is configured.
