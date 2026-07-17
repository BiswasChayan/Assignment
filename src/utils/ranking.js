/**
 * Computes "standard competition ranking" (1224 ranking) for a list of entries.
 * Entries with equal scores share the same rank; the rank after a tie skips
 * ahead to reflect how many entries preceded it (e.g. scores 100,90,90,80
 * produce ranks 1,2,2,4 — not 1,2,2,3).
 *
 * @param {Array<{playerId: number|string, score: number}>} entries
 * @returns {Array<{playerId: number|string, score: number, rank: number}>}
 *   Same shape as input entries, sorted by score descending, each with a
 *   `rank` field added. Does not mutate the input array.
 */
function computeRankings(entries) {
  const sorted = [...entries].sort((a, b) => b.score - a.score);

  let lastScore = null;
  let lastRank = 0;

  return sorted.map((entry, index) => {
    const position = index + 1; // 1-indexed position in sorted order
    if (entry.score !== lastScore) {
      lastRank = position;
      lastScore = entry.score;
    }
    return { ...entry, rank: lastRank };
  });
}

module.exports = { computeRankings };
