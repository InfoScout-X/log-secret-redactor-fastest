[![make.fun · u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/InfoScout-X/log-secret-redactor-fastest/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/InfoScout-X/log-secret-redactor-fastest/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

# Fastest Log Secret Redactor: Mask PII & Keys

Three ordered whole-text regex passes (API keys, emails, 16-digit cards) with cheap guards, byte-preserving otherwise. Reads /input/<id>.in, writes /output/<id>.out.

Bounty: https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f

## Notes

- Masks are bracketed labels ([CARD], [EMAIL], and friends) so the
  redacted log still reads like a log, just without the secrets.
- Patterns run strictest-shape first; a card number is claimed
  before any shorter numeric pattern can nibble at it.
- Nothing is parsed as JSON or key=value pairs, so mixed-format
  logs (plain lines, structured lines, stack traces) all work.
- Long request ids and timestamps survive: numeric patterns are
  fenced with word boundaries.
- Secrets split across line breaks are out of scope by design;
  one line is the unit of redaction.
- The tool only rewrites text; it never tries to validate whether
  a masked value was a real, live credential.
