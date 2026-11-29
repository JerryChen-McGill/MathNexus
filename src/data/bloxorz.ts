import type { BloxorzPuzzle } from '../lib/bloxorz';

// Boards transcribed from the user-provided Lingguang Bloxorz prototype.
// . = void, # = solid tile, F = fragile tile, G = goal.
export const bloxorzLevels: BloxorzPuzzle[] = [
  {
    "name": "初识翻转",
    "rows": [
      ".......",
      ".#####.",
      ".#####.",
      ".##F#G.",
      ".#####.",
      ".#####.",
      "......."
    ],
    "start": [
      1,
      1
    ]
  },
  {
    "name": "转角前行",
    "rows": [
      "........",
      ".###....",
      ".#####..",
      ".##F##..",
      "..#####.",
      "....##G.",
      ".....##.",
      "........"
    ],
    "start": [
      1,
      1
    ]
  },
  {
    "name": "窄路远行",
    "rows": [
      ".........",
      ".###.....",
      ".######..",
      ".#######.",
      "...#####.",
      ".....##G.",
      "........."
    ],
    "start": [
      1,
      1
    ]
  },
  {
    "name": "步步为营",
    "rows": [
      ".........",
      ".###.....",
      ".####....",
      "...####..",
      "...#####.",
      "....####.",
      ".....##G.",
      "......##.",
      "........."
    ],
    "start": [
      1,
      1
    ]
  },
  {
    "name": "脆弱地砖",
    "rows": [
      "........",
      ".#####..",
      ".#FF##..",
      ".#FF##..",
      ".######.",
      ".#####G.",
      ".....##.",
      "........"
    ],
    "start": [
      1,
      1
    ]
  },
  {
    "name": "曲折走廊",
    "rows": [
      "..........",
      ".###......",
      ".######...",
      ".....###..",
      ".....####.",
      ".......##.",
      ".......#G.",
      ".........."
    ],
    "start": [
      1,
      1
    ]
  },
  {
    "name": "中心之旅",
    "rows": [
      ".........",
      ".#######.",
      ".#######.",
      ".#######.",
      ".###G###.",
      ".#######.",
      ".#######.",
      ".#######.",
      "........."
    ],
    "start": [
      1,
      1
    ]
  },
  {
    "name": "绕开陷阱",
    "rows": [
      "..........",
      ".#####....",
      ".#######..",
      ".##FF###..",
      ".##FF####.",
      ".########.",
      "....####G.",
      ".....####.",
      ".........."
    ],
    "start": [
      1,
      1
    ]
  },
  {
    "name": "蜿蜒高台",
    "rows": [
      "...........",
      ".###.......",
      ".#####.....",
      "...#####...",
      "....#####..",
      ".....#####.",
      ".....#####.",
      "......###G.",
      ".......###.",
      "..........."
    ],
    "start": [
      1,
      1
    ]
  },
  {
    "name": "终极翻转",
    "rows": [
      "...........",
      ".###.......",
      ".######....",
      ".#######...",
      ".....####..",
      ".....#FF#..",
      ".....#FF##.",
      ".......###.",
      "........##.",
      "........#G.",
      "..........."
    ],
    "start": [
      1,
      1
    ]
  }
];

/** Rotate or mirror the same difficulty board to give each chapter a fresh route. */
export function bloxorzVariant(index: number, stage: number): BloxorzPuzzle {
  const source = bloxorzLevels[Math.min(Math.max(0, index), bloxorzLevels.length - 1)];
  const height = source.rows.length;
  const width = source.rows[0].length;
  const transforms = [
    { height, width, map: (r: number, c: number) => [r, c] },
    { height: width, width: height, map: (r: number, c: number) => [c, height - 1 - r] },
    { height, width, map: (r: number, c: number) => [height - 1 - r, width - 1 - c] },
    { height: width, width: height, map: (r: number, c: number) => [width - 1 - c, r] },
    { height, width, map: (r: number, c: number) => [r, width - 1 - c] },
    { height, width, map: (r: number, c: number) => [height - 1 - r, c] },
    { height: width, width: height, map: (r: number, c: number) => [c, r] },
    { height: width, width: height, map: (r: number, c: number) => [width - 1 - c, height - 1 - r] },
  ];
  const variants = transforms.map(({ height: nextHeight, width: nextWidth, map }) => {
    const rows = Array.from({ length: nextHeight }, () => Array(nextWidth).fill('.'));
    source.rows.forEach((row, r) => [...row].forEach((cell, c) => {
      const [y, x] = map(r, c);
      rows[y][x] = cell;
    }));
    const [startY, startX] = map(source.start[0], source.start[1]);
    return { ...source, rows: rows.map(row => row.join('')), start: [startY, startX] as [number, number] };
  });
  const unique = [...new Map(variants.map(puzzle => [`${puzzle.rows.join('/')}|${puzzle.start}`, puzzle])).values()];
  const variant = unique[stage % unique.length];
  if (stage >= unique.length) {
    // Symmetric source boards can have fewer than five rotations. Add one
    // harmless margin column so the route stays identical but the map differs.
    return { ...variant, rows: variant.rows.map(row => `.${row}`), start: [variant.start[0], variant.start[1] + 1] };
  }
  return variant;
}
