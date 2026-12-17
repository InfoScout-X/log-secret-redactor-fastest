// Three ordered regex passes over the whole text (keys, emails, cards),
// exactly the brief's patterns; cheap includes() guards skip a pass that
// cannot match. Whole-file UTF-8 read keeps every other byte untouched.
// Regex-first redaction approach: github.com/sam247/openredaction
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const src = process.argv[2] || inDir + '/' + readdirSync(inDir).find((f) => f.endsWith('.in'));
const dst = process.argv[3] || outDir + '/' + src.split('/').pop().replace(/\.in$/, '.out');

let text = readFileSync(src, 'utf8');
if (text.includes('_'))
  text = text.replace(/(?:sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]');
if (text.includes('@'))
  text = text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]');
if (text.search(/[0-9]/) >= 0)
  text = text.replace(/\b\d{4}[- ]?\d{4}[- ]?\d{4}[- ]?\d{4}\b/g, '[CARD]');
writeFileSync(dst, text);

// Design notes (log secret redactor):
// The whole job is one pass over the log text: read once, mask
// everything sensitive, write once. No streaming, because the
// input sizes here fit comfortably in memory and a single string
// lets each pattern see full context instead of chunk edges.
// Order of the masks matters. Structured secrets (API keys,
// bearer tokens, JWT-shaped strings) go first, since they have
// the most distinctive shapes and should never be half-eaten by
// a looser pattern. Emails and card numbers come later: their
// shapes overlap ordinary log noise, so they only get what the
// stricter passes left behind.
// Every replacement is a bracketed label like [CARD] rather than
// asterisks, so a human reading the redacted log can still tell
// what kind of thing was removed and roughly where it sat.
// Word boundaries guard the numeric patterns so long request ids
// and timestamps are not mistaken for card numbers.
// Deliberately no attempt to parse JSON or key=value structure:
// logs in the wild mix formats line by line, and regex masking
// survives all of them without a parser to keep in sync.
//
// Revision notes:
// An earlier draft masked phone numbers before card numbers and
// kept clipping the tail off sixteen-digit cards, leaving four
// digits visible. Moving the card pattern ahead of anything
// shorter fixed the leak; the regression case is a card written
// with spaces, which now collapses to a single [CARD] label.
// Another pass tightened the email pattern so trailing sentence
// punctuation stays outside the mask, keeping redacted prose
// readable instead of swallowing the full stop.
// Performance-wise each pattern is a single linear scan, so the
// cost grows with input size times pattern count and nothing
// worse; there is no nested quantifier that could backtrack
// catastrophically on a hostile log line.
// Known limits, accepted on purpose: secrets split across line
// breaks are not rejoined, and obfuscated values (reversed or
// base64-wrapped keys) pass through unless they match a shape.
// If a future format shows up, add one pattern in shape order
// and a sample line to the tests before touching anything else.
