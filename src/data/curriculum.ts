export type LevelParams = Record<string, number | string | boolean>;
export const rankOf = (level: number) => Math.max(0, Math.min(12, Math.floor((level - 1) / 5)));
// Separate, bounded progressions. Never add arbitrary integers to Sudoku or magic-square orders.
export function curriculumParams(id: string, rank: number, original: LevelParams): LevelParams {
  const r = rank;
  const p: LevelParams = { ...original, rank: r, timeLimit: 0 };
  const grid = [2,4,4,6,6,9,9,9,9,9,9,9,9][r];
  switch (id) {
    case 'sudoku': return { ...p, size: grid, prefill: [3,13,10,26,22,48,43,38,34,30,27,24,22][r] };
    case 'magic-square': return { ...p, size: [3,3,3,3,5,5,5,5,7,7,7,9,9][r], prefill: [8,7,5,3,20,17,14,11,30,25,20,32,24][r] };
    case 'sliding-puzzle': case 'puzzle-challenge': return { ...p, size: [2,2,3,3,3,4,4,4,4,5,5,5,5][r], shuffle: [1,3,6,10,18,24,35,50,70,90,120,160,220][r] };
    case 'minesweeper': return { ...p, width: [3,5,6,7,8,9,10,12,14,16,20,24,30][r], height: [3,5,6,7,8,9,10,10,12,16,16,16,16][r], mines: [1,2,4,6,9,12,17,22,33,51,66,80,99][r] };
    case 'hanoi': return { ...p, disks: [1,2,3,3,4,4,5,5,6,6,7,7,8][r], optimal: r >= 3, moveSlack: [20,20,20,0,12,0,15,0,20,0,24,0,0][r] };
    case 'nim': return { ...p, piles: [1,2,2,3,3,4,4,5,5,6,6,7,8][r], maxStones: [3,4,7,7,12,12,20,20,31,31,48,63,63][r], variant: r >= 7 ? 1 : 0 };
    case 'bash-game': case 'pinecone-battle': { const m = [2,2,3,4,5,6,7,8,9,10,12,14,16][r],variant=r>=8?1:0; return { ...p, total: (m+1)*(r+1)+(variant?2:1), maxTake: m, variant }; }
    case 'number-race': { const m = r+2; return { ...p, target: (m+1)*(r+2)+(r>=7?2:1), maxStep:m, variant:r>=7?1:0 }; }
    case 'number-bomb': { const max = [5,10,20,50,100,250,500,1000,5000,10000,100000,1000000,1000000000][r]; return { ...p, max, guesses: r<3?0:Math.ceil(Math.log2(max+1)) }; }
    case 'gomoku': return { ...p, size: r<3?7:r<6?9:r<9?11:15, win: r<3?4:5, depth:r, moveTime:0 };
    case 'tic-tac-toe': return { ...p, size:r<5?3:r<9?4:5, win:r<5?3:r===12?5:4, depth:r<5?r-1:r<9?r-4:r===12?3:r-8 };
    case 'number-pyramid': return { ...p, size:Math.min(8,2+Math.floor(r/2)), maxValue:2+r*3, operation:'sum' };
    case 'chicken-rabbit': { const species=r<5?2:r<9?3:r<10?4:5; const counts=Array.from({length:species},(_,i)=>2+r*(i+1));return {...p,species,heads:counts.reduce((a,b)=>a+b,0),legs:counts.reduce((sum,count,i)=>sum+count*(2*i+2),0),pairSums:counts.slice(0,-2).map((x,i)=>x+counts[i+1]).join(',')}; }
    case 'hundred-chicken': { if(r>=9){const total=100+30*(r-9);return {...p,rooster:5,hen:3,chick3:1,total,money:total,allSolutions:true};} const rooster=3+r, hen=2+Math.floor(r/2), chick3=1; const a=1+r,b=2+r,c=3*(2+r); return {...p,rooster,hen,chick3,total:a+b+c,money:a*rooster+b*hen+c/3}; }
    case 'sunzi': return {...p, modulusCount:Math.min(7,2+Math.floor(Math.max(0,r-1)/2)), modOffset:Math.max(0,(r-1)%2)};
    case 'bloxorz': case 'lighthouse': return {...p,puzzleIndex:Math.min(r,9), extraChallenge:Math.max(0,r-9)};
    default: return p;
  }
}
