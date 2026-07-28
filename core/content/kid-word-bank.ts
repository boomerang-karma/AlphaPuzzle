import commonWordSource from "./word-banks/common-words.json" with { type: "json" };
import commonBlocklistSource from "./word-banks/common-blocklist.json" with { type: "json" };
import extendedWordSource from "./word-banks/extended-words.json" with { type: "json" };
import extendedBlocklistSource from "./word-banks/extended-blocklist.json" with { type: "json" };
import kidFriendlyRootSource from "./word-banks/kid-friendly-roots.json" with { type: "json" };

function normalizeWords(words: readonly string[]) {
  return words
    .map((word) => word.trim().toUpperCase())
    .filter(Boolean);
}

function shortWordsOnly(words: readonly string[]) {
  return words.filter((word) => /^[A-Z]{3,6}$/.test(word));
}

function pluralize(word: string) {
  if (/(ch|sh|s|x|z)$/i.test(word)) return `${word}ES`;
  if (/[^aeiou]y$/i.test(word)) return `${word.slice(0, -1)}IES`;
  return `${word}S`;
}

const roots = normalizeWords(kidFriendlyRootSource);
const extendedBlocklist = new Set(normalizeWords(extendedBlocklistSource));
const commonBlocklist = new Set(normalizeWords(commonBlocklistSource));

/** Additional short dictionary entries for open Word Wilds play. */
export const EXTENDED_WORD_BANK = shortWordsOnly(
  normalizeWords(extendedWordSource),
).filter((word) => !extendedBlocklist.has(word));

/** Familiar, frequency-ordered words for open Word Wilds play. */
export const COMMON_WORD_BANK = shortWordsOnly(
  normalizeWords(commonWordSource),
).filter((word) => !commonBlocklist.has(word));

/** A device-local vocabulary bank for Word Wilds. */
export const KID_WORD_BANK = new Set([
  ...roots,
  ...roots.map(pluralize),
  ...EXTENDED_WORD_BANK,
  ...COMMON_WORD_BANK,
]);

/** Curated vocabulary used for kid-focused missed-word hints. */
export const KID_FRIENDLY_WORD_BANK = new Set([
  ...roots,
  ...roots.map(pluralize),
]);

export const KID_WORD_BANK_SIZE = KID_WORD_BANK.size;
