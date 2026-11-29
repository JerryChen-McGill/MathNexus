import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { foundationIds } from '../src/data/foundation.ts';

test('all 42 game types have 65 named levels and distinct chapter parameters', async () => {
  const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'silent' });
  try {
    const { games, levelConfigs, chapterNames } = await vite.ssrLoadModule('/src/data/games.ts');
    const ids = games.map(game => game.id);
    assert.equal(ids.length, 42);
    assert.deepEqual(new Set(ids), new Set(foundationIds));
    assert.equal(chapterNames.length, 13);
    for (const id of ids) {
      const levels = levelConfigs[id];
      assert.equal(levels.length, 65, id);
      for (let chapter = 0; chapter < 13; chapter++) {
        const first = levels[chapter * 5];
        assert.ok(first.name.startsWith(chapterNames[chapter]), `${id}: ${chapter}`);
        for (let stage = 1; stage < 5; stage++) {
          assert.ok(levels[chapter * 5 + stage].name.startsWith(chapterNames[chapter]));
          assert.ok(levels[chapter * 5 + stage].params);
        }
        const chapterStages = levels.slice(chapter * 5, chapter * 5 + 5).map(level => level.params.stage);
        assert.deepEqual(chapterStages, [0, 1, 2, 3, 4], `${id}: ${chapterNames[chapter]} stages`);
        if (chapter > 0) assert.notDeepEqual(first.params, levels[(chapter - 1) * 5].params, `${id}: chapters ${chapter - 1}/${chapter}`);
      }
    }
    for (const id of ['math24', 'number-race', 'bash-game', 'pinecone-battle', 'hundred-chicken', 'chicken-rabbit']) {
      for (let chapter = 0; chapter < chapterNames.length; chapter++) {
        const tasks = levelsForChapter(levelConfigs[id], chapter).map(({ params }) => {
          const { stage: _stage, stageSeed: _seed, ...task } = params;
          return JSON.stringify(task);
        });
        assert.equal(new Set(tasks).size, 5, `${id}: ${chapterNames[chapter]} tasks`);
      }
    }
  } finally {
    await vite.close();
  }
});

function levelsForChapter(levels, chapter) {
  return levels.slice(chapter * 5, chapter * 5 + 5);
}
