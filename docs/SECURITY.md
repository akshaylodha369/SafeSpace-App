# SafeSpace security notes

## Current boundaries

- No account, cloud sync, analytics, advertising SDK or remote AI endpoint is configured.
- The existing incident workspace remains local AsyncStorage JSON. This is not encrypted and can be lost if app data is cleared or the app is uninstalled.
- The offline pattern check runs on-device and does not send message text to a service.
- A backup encryption helper is included, but until its round-trip tests and device compatibility are green it must be treated as experimental and not relied on as the only backup.
- SHA-256 values are change-detection aids, not proof of origin, authenticity or admissibility.

## Threat model

Protect against accidental disclosure, casual device access, accidental file changes and loss. This prototype does not protect against a compromised/rooted device, malware, an attacker with device unlock access, malicious OS backups, or coercion. App lock and secure hardware-backed key lifecycle are not yet integrated.

## Data handling

Keep originals separate from redacted/exported copies. Do not store intimate images, especially images involving minors. Do not log user-submitted content. Ask for permissions at point of use. Provide clear deletion and export controls before claiming data lifecycle guarantees.

## DPDP Act readiness

This document is not a legal compliance opinion. Obtain review from a qualified Indian privacy lawyer before public launch, especially around children's data, consent/parental requirements, notice, purpose limitation, retention, security safeguards, grievance handling and data principal rights.
