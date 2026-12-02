# SafeSpace feature status

Status is based on code and CI. Android-only behaviour is not considered verified without a real device test.

| Feature | Status | Detail |
|---|---|---|
| Five-tab navigation | Complete | Home, Review, Vault, Learn, Me; sci-fi active/inactive states |
| First-run onboarding | Partial | Four local screens; optional age guidance not configurable |
| Get Help sheet | Partial | India 112, official portal, 1930 financial-fraud-only, trusted-adult reminder |
| Incident records | Partial | Android SQLite v1 stores versioned workspace JSON in one row; web uses AsyncStorage |
| Screenshot evidence copy | Partial | New captures copied to app-managed documents; older references remain |
| SHA-256 integrity | Partial | New screenshot original bytes and text content are hashed; manual verification; no origin proof |
| Encrypted backup/restore | Partial | AES-256-GCM + PBKDF2-SHA256, passphrase, share and replace restore; no merge mode; physical-device test pending |
| Complaint assistant | Improved | Editable factual draft can prefill from a selected incident and its evidence index; user must review and submit independently |
| Offline review engine | Partial | Basic Pattern Check and scam red-flag list; limited patterns, not AI |\n| In-app assistant | Partial | Persistent movable guide, route shortcuts, contextual screen label, secure server-side OpenAI-compatible proxy and local fallback; requires OPENAI_API_KEY on Render; cross-platform voice input/read-aloud integrated with explicit permission prompts; device verification pending; workflow actions not implemented |
| Evaluation harness | Partial | 160 synthetic cases, deterministic held-out split and metrics; no real human-labelled benchmark |
| OCR screenshot analysis | Not implemented | Screenshots are not analysed |
| Android share integration | Implemented in app config and UI; device verification pending | Android text and image shares open a consent-first review screen; requires a new native APK build |
| Proactive Shield | Not implemented | Explainer and feasibility notes only |
| Academy | Partial | Five lessons with local completion progress; no quizzes or Hindi |
| Safety Circle | Partial | Local trusted contacts and user-initiated share; no automatic alerts |
| Authentication/cloud sync | Not implemented | No account or backend |
| App lock | Not implemented | No biometric/PIN gate |
| Data export/delete-all | Partial | Encrypted workspace backup and local delete-all; no merge restore |
| Desktop rail | Not implemented | Wide-screen layout not verified |

No claim of legal compliance, evidence authenticity or real-world classifier accuracy is made. The AI assistant is not considered connected until the server-side provider key is configured and a live request is tested.
