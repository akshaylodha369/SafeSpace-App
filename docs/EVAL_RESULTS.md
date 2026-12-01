# SafeSpace offline review engine — evaluation results

**Evaluation run:** GitHub Actions Quality checks, revision `5f298a6321011d23b186288d16b5c33a56db196d`  
**Dataset:** 160 synthetic examples; 128 development subset and 32 deterministic held-out examples (every fifth case).  
**Important:** These are synthetic seed phrases written for initial testing. They are not real user data, not independently human-labelled and not representative of the languages, dialects, sarcasm or context found in actual conversations. Do not present these figures as real-world accuracy.

## Development subset

- Accuracy: **49/128 (38.3%)**
- harassment: precision 0.00, recall 0.00
- threat: precision 1.00, recall 0.38
- sexual_harassment: precision 1.00, recall 0.38
- scam_phishing: precision 1.00, recall 0.50
- impersonation: precision 1.00, recall 0.25
- ordinary_criticism: precision 1.00, recall 0.13
- banter_joke: precision 1.00, recall 0.44
- unclear: precision 0.17, recall 1.00

## Held-out subset

- Accuracy: **17/32 (53.1%)**
- harassment: precision 1.00, recall 0.25
- threat: precision 1.00, recall 0.75
- sexual_harassment: precision 1.00, recall 0.25
- scam_phishing: precision 1.00, recall 1.00
- impersonation: precision 1.00, recall 0.50
- ordinary_criticism: precision 1.00, recall 0.25
- banter_joke: precision 1.00, recall 0.25
- unclear: precision 0.21, recall 1.00

## Interpretation and known failures

The engine returns Unclear for many examples. That reduces some overconfident labels but causes very low recall for several categories, especially harassment, criticism and impersonation. Harassment recall is 0.00 on the development subset and 0.25 on held-out. Ordinary criticism recall is 0.13 / 0.25. These are not acceptable metrics for a dependable classifier.

The current rules are incomplete and language coverage is very limited. They may miss indirect wording, spelling variants, Devanagari/Hinglish combinations, conversational context and culturally specific expressions. A real release must keep the result visibly experimental, must not label it AI, and must not use it as the sole basis for a consequential decision.

## Next evaluation work

- Have qualified reviewers label an ethically sourced, consented, de-identified dataset.
- Include separate train/development/held-out splits by conversation/source to avoid near-duplicate leakage.
- Report per-language and per-script precision/recall, calibration and false-positive/false-negative review.
- Do not scrape private chats or collect messages from minors without an appropriate lawful, ethical process.
- Until evidence improves, prefer the user-controlled context and evidence tools over automated labels.
