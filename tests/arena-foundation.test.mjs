import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { createServer } from 'vite';
import { foundationIds } from '../src/data/foundation.ts';

test('preschool levels 1–5 render the foundation game, including 24 point target 3', async () => {
  const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'silent' });
  try {
    const { GameSession } = await vite.ssrLoadModule('/src/pages/GameArena.tsx');
    for (let level = 1; level <= 5; level++) {
      const markup = renderToStaticMarkup(React.createElement(MemoryRouter, {
        initialEntries: [`/program/math24/play/${level}`],
      }, React.createElement(GameSession, { gameId: 'math24', level, onRestart: () => {} })));
      assert.match(markup, /合在一起，一共有几个？/, `level ${level}`);
      assert.match(markup, /●  \+  ● ●/, `level ${level}`);
      assert.doesNotMatch(markup, /先选一个数字，再选运算符/, `level ${level}`);
    }
    for (const gameId of foundationIds) for (const level of [1, 5]) {
      const markup = renderToStaticMarkup(React.createElement(MemoryRouter, null,
        React.createElement(GameSession, { gameId, level, onRestart: () => {} })));
      assert.match(markup, /启蒙练习/, `${gameId} level ${level}`);
      assert.match(markup, /foundation-visual/, `${gameId} level ${level}`);
    }
  } finally {
    await vite.close();
  }
});
