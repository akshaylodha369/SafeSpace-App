# Offline review engine evaluation

Run `npm run eval` to calculate category precision/recall, confusion matrix and failures against the synthetic seed set in `data/eval/cases.json`.

The examples are synthetic and require human review. They are not representative of real user messages, dialects or platform data. The held-out split is deterministic (every fifth example) and should not be used for tuning. No real-world accuracy claim is made. Do not publish accuracy claims from this synthetic set.
