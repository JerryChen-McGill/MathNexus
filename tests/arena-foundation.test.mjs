import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { createServer } from 'vite';
import { foundationIds } from '../src/data/foundation.ts';

test('the first level introduces the game and the next four levels change their math task', async () => {
  const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'silent' });
  try {
    const { GameSession } = await vite.ssrLoadModule('/src/pages/GameArena.tsx');
    const targets = [];
    for (let level = 1; level <= 5; level++) {
      const markup = renderToStaticMarkup(React.createElement(MemoryRouter, {
        initialEntries: [`/program/math24/play/${level}`],
      }, React.createElement(GameSession, { gameId: 'math24', level, onRestart: () => {} })));
      if (level === 1) {
        assert.match(markup, /启蒙练习/, `level ${level}`);
        assert.match(markup, /foundation-visual/, `level ${level}`);
      } else {
        assert.match(markup, /合成 [3-7]/, `level ${level}`);
        const target = markup.match(/合成 ([3-7])/)[1];
        targets.push(target);
      }
    }
    assert.equal(new Set(targets).size, 4);
    for (const gameId of foundationIds) {
      const markup = renderToStaticMarkup(React.createElement(MemoryRouter, null,
        React.createElement(GameSession, { gameId, level: 1, onRestart: () => {} })));
      assert.match(markup, /启蒙练习/, `${gameId} level 1`);
      assert.match(markup, /foundation-visual/, `${gameId} level 1`);
    }
  } finally {
    await vite.close();
  }
});
