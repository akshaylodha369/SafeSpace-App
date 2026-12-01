# SafeSpace security notes

## Current boundaries
- No account, cloud sync, analytics, advertising SDK or remote AI endpoint is configured.
- Incident workspace metadata remains in AsyncStorage JSON. It is not encrypted at rest and can be lost if app data is cleared or the app is uninstalled.
- New screenshot captures are copied into app-managed documents storage and hashed with SHA-256. Verification recomputes the hash. Legacy screenshot URI records are not upgraded automatically.
- Text-content hashes cover the saved UTF-8 text only; they do not hash source screenshots or prove who created content or when.
- Encrypted backup uses AES-256-GCM with a 256-bit PBKDF2-SHA256-derived key (310,000 iterations), random salt and nonce. Forgetting the passphrase means the backup cannot be recovered. Treat device behaviour as unverified until CI and real-device round-trip tests pass.
- PDF export uses the system share sheet. Shared/exported copies are outside SafeSpace's control.
- The offline pattern check processes text locally and sends nothing to a service.

## Threat model
This prototype aims to reduce accidental loss and casual exposure. It does not protect against a compromised/rooted device, malware, an attacker with device-unlock access, coercion, screenshots made outside the app, or platform-side copies. Activity history is stored in editable local workspace JSON and is not tamper-proof.

## Data handling
Keep originals separate from redacted/exported copies. Do not store intimate images, especially images involving minors. Do not log user-submitted content. Ask for permissions at point of use. Deleting records removes managed screenshot copies when the record is deleted, but previously exported or shared files are not recalled.

## DPDP Act readiness
This is not a legal compliance opinion. Obtain review from a qualified Indian privacy lawyer before public launch, especially for children's data, consent/parental requirements, notice, purpose limitation, retention, safeguards, grievance handling and data principal rights.
