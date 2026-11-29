// Transcribed from the playable Lingguang reference (2026-11-24).
// . = white cell, # = wall, 0–4 = wall with an adjacent-lighthouse clue.
// The reference has impossible zero clues in levels 4/6/8/9/10. One clue per
// affected board is corrected, preserving every wall. Targets are solver-verified.
export const lighthouseLevels = [
  { name: '初见灯塔', target: 1, rows: ['.0', '..'] },
  { name: '小试牛刀', target: 2, rows: ['.0.', '.#.', '...'] },
  { name: '渐入佳境', target: 4, rows: ['.1..', '...0', '..1.', '0...'] },
  { name: '稳步前进', target: 6, rows: ['..#..', '.1..#', '#..0.', '.....', '.#...'] },
  { name: '挑战升级', target: 7, rows: ['...#..', '.0...#', '#...0.', '..#...', '....#.', '.#.0..'] },
  { name: '层层递进', target: 11, rows: ['..#....', '.2..#..', '#..0..#', '.....0.', '.#.....', '...0..#', '..#..#.'] },
  { name: '智慧考验', target: 12, rows: ['...#....', '.0...#..', '#..0...#', '.....0..', '.#..#...', '...0...#', '..#...0.', '....#...'] },
  { name: '大师之路', target: 16, rows: ['...#....#', '.0...#...', '#..4...0.', '.....0...', '.#..#...#', '...0...0.', '..#...#..', '.0...0...', '#...#...#'] },
  { name: '智慧巅峰', target: 20, rows: ['...#....#.', '.0...#....', '#..4...0..', '.....0...#', '.#..#...#.', '...0...0..', '..#...#...', '.0...0...#', '#...#...#.', '...#...0..'] },
  { name: '终极挑战', target: 24, rows: ['...#....#..', '.0...#....#', '#..4...0...', '.....0...#.', '.#..#...#..', '...0...0...', '..#...#...#', '.0...0...#.', '#...#...#..', '...#...0...', '..#...#...#'] },
];

/** Return a fresh board at the source chapter's target difficulty. */
export function lighthouseVariant(index: number, stage: number) {
  const source = lighthouseLevels[Math.min(Math.max(0, index), lighthouseLevels.length - 1)];
  const size = source.rows.length;
  const transforms = [
    (r: number, c: number) => [r, c],
    (r: number, c: number) => [c, size - 1 - r],
    (r: number, c: number) => [size - 1 - r, size - 1 - c],
    (r: number, c: number) => [size - 1 - c, r],
    (r: number, c: number) => [r, size - 1 - c],
    (r: number, c: number) => [size - 1 - r, c],
    (r: number, c: number) => [c, r],
    (r: number, c: number) => [size - 1 - c, size - 1 - r],
  ];
  const boards = transforms.map(transform => {
    const rows = Array.from({ length: size }, () => Array(size).fill('.'));
    source.rows.forEach((row, r) => [...row].forEach((cell, c) => {
      const [y, x] = transform(r, c);
      rows[y][x] = cell;
    }));
    return rows.map(row => row.join(''));
  });
  const unique = [...new Map(boards.map(rows => [rows.join('/'), rows])).values()];
  if (index === 0 && unique.length < 5) {
    // Four equivalent 2×2 clue placements plus one slightly larger board;
    // each remains a one-lighthouse kindergarten task.
    return [
      { ...source, rows: ['.0', '..'] },
      { ...source, rows: ['0.', '..'] },
      { ...source, rows: ['..', '0.'] },
      { ...source, rows: ['..', '.0'] },
      { ...source, rows: ['0.#', '...', '#.#'] },
    ][stage % 5];
  }
  if (index === 1 && unique.length < 5 && stage === 4) {
    return { ...source, rows: ['#0.', '.#.', '...'] };
  }
  const rows = unique[stage % unique.length];
  return { ...source, rows };
}
