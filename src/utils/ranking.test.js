// Plain-Node sanity test for computeRankings — no test framework needed.
// Run with: node src/utils/ranking.test.js
const assert = require('assert');
const { computeRankings } = require('./ranking');

function run() {
  // Test 1: simple descending, no ties
  {
    const input = [
      { playerId: 1, score: 50 },
      { playerId: 2, score: 90 },
      { playerId: 3, score: 70 },
    ];
    const result = computeRankings(input);
    assert.deepStrictEqual(
      result.map((r) => [r.playerId, r.rank]),
      [
        [2, 1],
        [3, 2],
        [1, 3],
      ]
    );
  }

  // Test 2: ties share a rank, next rank skips ahead (1,2,2,4)
  {
    const input = [
      { playerId: 'a', score: 100 },
      { playerId: 'b', score: 90 },
      { playerId: 'c', score: 90 },
      { playerId: 'd', score: 80 },
    ];
    const result = computeRankings(input);
    assert.deepStrictEqual(
      result.map((r) => r.rank),
      [1, 2, 2, 4]
    );
  }

  // Test 3: all tied
  {
    const input = [
      { playerId: 1, score: 5 },
      { playerId: 2, score: 5 },
      { playerId: 3, score: 5 },
    ];
    const result = computeRankings(input);
    assert.deepStrictEqual(
      result.map((r) => r.rank),
      [1, 1, 1]
    );
  }

  // Test 4: empty input
  {
    assert.deepStrictEqual(computeRankings([]), []);
  }

  // Test 5: does not mutate input
  {
    const input = [
      { playerId: 1, score: 10 },
      { playerId: 2, score: 20 },
    ];
    const inputCopy = JSON.parse(JSON.stringify(input));
    computeRankings(input);
    assert.deepStrictEqual(input, inputCopy);
  }

  console.log('All ranking.js tests passed.');
}

run();
