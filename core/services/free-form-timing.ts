/** The longest a Word Wilds round can run, including earned time. */
export const WORD_WILDS_MAX_SECONDS = 5 * 60;

/** Time awarded for each newly accepted Word Wilds discovery. */
export const WORD_WILDS_CORRECT_WORD_BONUS_SECONDS = 5;

export function getWordWildsVariationTime(
  durationSeconds: number,
  variationIndex: number,
) {
  return Math.min(
    WORD_WILDS_MAX_SECONDS,
    Math.max(60, durationSeconds - (variationIndex % 3) * 10),
  );
}

export function awardWordWildsTime(currentSeconds: number) {
  return Math.min(
    WORD_WILDS_MAX_SECONDS,
    currentSeconds + WORD_WILDS_CORRECT_WORD_BONUS_SECONDS,
  );
}
