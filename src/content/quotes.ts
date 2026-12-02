/**
 * Temporary placeholder quotes for the Sefirah Castle entrance sequence.
 * Replace these 18 lines with your own personal quotes later by editing only this file.
 * Do not hardcode quotes inside components, scenes, or stylesheets.
 */
export const TEMPORARY_ENTRANCE_QUOTES: readonly string[] = [
  'Every impossible structure begins as an idea someone refuses to abandon.',
  'Build quietly. Let the work become impossible to ignore.',
  'Curiosity is the first tool; discipline is the one that finishes.',
  'A better question can change the direction of an entire journey.',
  'The future belongs to those who keep learning how to shape it.',
  'Create with intent. Improve with evidence. Continue with courage.',
  'Ideas gain meaning when they survive contact with reality.',
  'Do not confuse the size of the vision with the size of the first step.',
  'Explore deeply. Think clearly. Build something that matters.',
  'The most useful skill is the willingness to become a beginner again.',
  'Progress is an accumulation of deliberate decisions.',
  'A system is only as strong as the thinking behind it.',
  'Let curiosity open the door; let consistency carry you through.',
  'Learn the principles. Question the defaults. Design your own path.',
  'Ambition sets the direction. Craftsmanship defines the result.',
  'Make room for experiments; that is where new paths begin.',
  'Small iterations can build extraordinary things.',
  'Dream beyond the blueprint, then engineer the details.',
] as const;

/**
 * Selects a random quote from the pool, avoiding consecutive repeats when possible.
 * Safe for empty or single-item pools. Call on client interaction only (never SSR).
 */
export function chooseRandomQuote(
  previousQuote?: string | null,
  pool: readonly string[] = TEMPORARY_ENTRANCE_QUOTES,
): string {
  if (pool.length === 0) {
    return '';
  }
  if (pool.length === 1) {
    return pool[0];
  }

  const candidates = previousQuote ? pool.filter((q) => q !== previousQuote) : pool;
  const source = candidates.length > 0 ? candidates : pool;
  const index = Math.floor(Math.random() * source.length);
  return source[index];
}
