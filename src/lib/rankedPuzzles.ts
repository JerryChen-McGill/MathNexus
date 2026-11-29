export const seedRandom=(seed:number)=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
export function shuffled<T>(items:T[],random:()=>number){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
export const runs=(row:number[])=>{const out:number[]=[];let n=0;for(const x of [...row,0]){if(x)n++;else if(n){out.push(n);n=0;}}return out;};
export const visible=(row:number[])=>{let max=0,count=0;for(const n of row)if(n>max){max=n;count++;}return count;};
export interface GridPuzzle { kind:string; size:number; max:number; solution:number[]; givens:number[]; boxes:number[]; cages:number[][]; clues:number[][]; relations:[number,number,boolean][] }
export function makeGrid(kind:string,rank:number,stage:number):GridPuzzle {
  const random=seedRandom(rank*101+stage*997+kind.length*83);
  let n=Math.min(9,3+Math.floor(rank/2));
  if(kind==='queens')n=rank+3;
  if(kind==='nonogram')n=rank+2;
  if(kind==='tango')n=4+2*Math.floor((rank-1)/3);
  if(kind==='killer-sudoku')n=rank<5?4:rank<9?6:9;
  const boxH=n===6?2:Math.floor(Math.sqrt(n)),boxW=n/boxH;
  const boxes=Array.from({length:n*n},(_,i)=>Math.floor(Math.floor(i/n)/boxH)*boxH+Math.floor(i%n/boxW));
  let solution:number[]=[];
  if(kind==='queens'){
    const cols:number[]=[];
    const place=(r:number):boolean=>{if(r===n)return true;for(const c of shuffled(Array.from({length:n},(_,i)=>i),random)){if(cols.every((v,i)=>v!==c&&Math.abs(v-c)!==r-i)){cols.push(c);if(place(r+1))return true;cols.pop();}}return false;};place(0);
    solution=Array.from({length:n*n},(_,i)=>+(cols[Math.floor(i/n)]===i%n));
  } else if(kind==='nonogram')solution=Array.from({length:n*n},()=>+(random()<.55));
  else if(kind==='tango'){
    let row=Array.from({length:n},(_,i)=>i%2+1);
    for(let t=0;t<100;t++){const next=shuffled(row,random);if(next.every((x,i)=>!(x===next[(i+1)%n]&&x===next[(i+2)%n]))){row=next;break;}}
    solution=Array.from({length:n*n},(_,i)=>row[(Math.floor(i/n)+i%n)%n]);
  } else {
    const symbols=shuffled(Array.from({length:n},(_,i)=>i+1),random);
    solution=Array.from({length:n*n},(_,i)=>symbols[(Math.floor(i/n)*(kind==='killer-sudoku'?boxW:1)+(kind==='killer-sudoku'?Math.floor(Math.floor(i/n)/boxH):0)+i%n)%n]);
  }
  const revealed=Math.max(0,Math.round(n*n*(.78-rank*.055)));
  const chosen=new Set(shuffled(Array.from({length:n*n},(_,i)=>i),random).slice(0,revealed));
  const givens=solution.map((x,i)=>chosen.has(i)?x:0);
  if(kind==='nonogram')givens.fill(0);
  if(kind==='queens'){
    givens.fill(0); const qs=shuffled(solution.flatMap((v,i)=>v?[i]:[]),random);
    qs.slice(0,Math.min(n-1,Math.max(0,4-Math.floor(rank/2)))).forEach(i=>givens[i]=1);
  }
  const rows=Array.from({length:n},(_,r)=>solution.slice(r*n,(r+1)*n));
  const cols=Array.from({length:n},(_,c)=>rows.map(row=>row[c]));
  const clues=kind==='nonogram'?[...rows,...cols].map(runs):kind==='skyscraper'?[...rows,...rows.map(x=>[...x].reverse()),...cols,...cols.map(x=>[...x].reverse())].map(x=>[visible(x)]):kind==='kakuro'?[...rows,...cols].map(row=>[row.slice(0,Math.floor(n/2)).reduce((a,b)=>a+b,0),row.slice(Math.floor(n/2)).reduce((a,b)=>a+b,0)]):[...rows,...cols].map(x=>[x.reduce((a,b)=>a+b,0)]);
  const cages:number[][]=[];
  if(kind==='killer-sudoku'){
    // Horizontal connected cages contain no repeated digits.
    for(let r=0;r<n;r++){let c=0;while(c<n){const width=Math.min(n-c,2+Math.floor(random()*Math.min(3,1+rank/4)));cages.push(Array.from({length:width},(_,k)=>r*n+c+k));c+=width;}}
  }
  const relations:[number,number,boolean][]=[];
  if(kind==='logic-fill'||kind==='tango')for(let r=0;r<n;r++)for(let c=0;c<n-1;c++){const a=r*n+c,b=a+1;if(random()<.6)relations.push([a,b,kind==='tango'?solution[a]===solution[b]:solution[a]<solution[b]]);}
  return {kind,size:n,max:kind==='tango'?2:kind==='queens'||kind==='nonogram'?1:n,solution,givens,boxes,cages,clues,relations};
}
export function checkGrid(p:GridPuzzle,a:number[]):boolean{
  const n=p.size;if(a.length!==n*n||p.givens.some((v,i)=>v&&v!==a[i]))return false;
  const rows=Array.from({length:n},(_,r)=>a.slice(r*n,(r+1)*n)),cols=Array.from({length:n},(_,c)=>rows.map(row=>row[c]));
  if(p.kind==='nonogram')return a.every(x=>x===0||x===1)&&[...rows,...cols].every((row,i)=>runs(row).join(',')===p.clues[i].join(','));
  if(p.kind==='queens'){
    const q=a.flatMap((v,i)=>v?[i]:[]);return q.length===n&&q.every((x,i)=>q.slice(0,i).every(y=>Math.floor(x/n)!==Math.floor(y/n)&&x%n!==y%n&&Math.abs(Math.floor(x/n)-Math.floor(y/n))!==Math.abs(x%n-y%n)));
  }
  if(a.some(x=>!Number.isInteger(x)||x<1||x>p.max))return false;
  if(p.kind==='tango')return [...rows,...cols].every(row=>row.filter(x=>x===1).length===n/2&&row.every((x,i)=>i<2||x!==row[i-1]||x!==row[i-2]))&&p.relations.every(([i,j,equal])=>(a[i]===a[j])===equal);
  if([...rows,...cols].some(row=>new Set(row).size!==n))return false;
  if(p.kind==='skyscraper')return [...rows,...rows.map(x=>[...x].reverse()),...cols,...cols.map(x=>[...x].reverse())].every((row,i)=>visible(row)===p.clues[i][0]);
  if(p.kind==='killer-sudoku')return Array.from(new Set(p.boxes)).every(b=>new Set(a.filter((_,i)=>p.boxes[i]===b)).size===n)&&p.cages.every(cage=>new Set(cage.map(i=>a[i])).size===cage.length&&cage.reduce((s,i)=>s+a[i],0)===cage.reduce((s,i)=>s+p.solution[i],0));
  if(p.kind==='logic-fill')return p.relations.every(([i,j,less])=>(a[i]<a[j])===less);
  if(p.kind==='kakuro')return [...rows,...cols].every((row,i)=>row.slice(0,Math.floor(n/2)).reduce((s,x)=>s+x,0)===p.clues[i][0]&&row.slice(Math.floor(n/2)).reduce((s,x)=>s+x,0)===p.clues[i][1]);
  return [...rows,...cols].every((row,i)=>row.reduce((s,x)=>s+x,0)===p.clues[i][0]);
}
export interface Edge {a:number;b:number;amount:number}
export function makeGraph(rank:number,stage:number){
  const random=seedRandom(rank*71+stage),n=rank+3,edges:Edge[]=[];
  // Union of cycles is connected and Eulerian; no hidden impossible trail.
  for(let i=0;i<n;i++)edges.push({a:i,b:(i+1)%n,amount:1});
  for(let k=0;k<Math.floor(rank/2);k++){const [a,b,c]=shuffled(Array.from({length:n},(_,i)=>i),random);edges.push({a,b,amount:1},{a:b,b:c,amount:1},{a:c,b:a,amount:1});}
  return {n,edges};
}
export interface HashiPuzzle { width:number; clues:number[]; edges:{a:number;b:number;amount:number}[] }
export function makeHashi(rank:number,stage:number):HashiPuzzle {
  const width=Math.min(6,2+Math.floor((rank+1)/3)),n=width*width,random=seedRandom(rank*439+stage*37+17);
  const edges:{a:number;b:number;amount:number}[]=[];
  for(let r=0;r<width;r++)for(let c=0;c<width;c++){
    const a=r*width+c;
    if(c<width-1)edges.push({a,b:a+1,amount:0});
    if(r<width-1)edges.push({a,b:a+width,amount:0});
  }
  const parent=Array.from({length:n},(_,i)=>i);
  const root=(i:number):number=>parent[i]===i?i:(parent[i]=root(parent[i]));
  for(const edge of shuffled(edges,random)){
    const a=root(edge.a),b=root(edge.b);
    if(a!==b){parent[a]=b;edge.amount=1;}
  }
  const clues=Array(n).fill(0);
  for(const edge of edges)if(edge.amount){clues[edge.a]++;clues[edge.b]++;}
  for(const edge of shuffled(edges,random)){
    if(random()>=Math.min(.4,.1+rank*.022))continue;
    if(clues[edge.a]>=8||clues[edge.b]>=8||edge.amount===2)continue;
    edge.amount++;clues[edge.a]++;clues[edge.b]++;
  }
  return {width,clues,edges};
}
export function checkHashi(p:HashiPuzzle,bridges:number[]):boolean {
  if(bridges.length!==p.edges.length||bridges.some(x=>!Number.isInteger(x)||x<0||x>2))return false;
  const degrees=Array(p.clues.length).fill(0),links=Array.from({length:p.clues.length},()=>[] as number[]);
  p.edges.forEach(({a,b},i)=>{degrees[a]+=bridges[i];degrees[b]+=bridges[i];if(bridges[i]){links[a].push(b);links[b].push(a);}});
  if(degrees.some((degree,i)=>degree!==p.clues[i]))return false;
  const seen=new Set([0]),queue=[0];
  for(let i=0;i<queue.length;i++)for(const next of links[queue[i]])if(!seen.has(next)){seen.add(next);queue.push(next);}
  return seen.size===p.clues.length;
}
export function makeJug(rank:number,stage=0){
  const caps=[2*rank+3+2*stage,2*rank+1+2*stage];const queue:[[number,number],number][]=[[[0,0],0]],seen=new Set(['0,0']);const depths=new Map<number,number>();
  for(let q=0;q<queue.length;q++){const [[a,b],d]=queue[q];for(const v of [a,b])if(!depths.has(v))depths.set(v,d);const ab=Math.min(a,caps[1]-b),ba=Math.min(b,caps[0]-a);for(const s of [[caps[0],b],[a,caps[1]],[0,b],[a,0],[a-ab,b+ab],[a+ba,b-ba]] as [number,number][]){if(!seen.has(s.join(','))){seen.add(s.join(','));queue.push([s,d+1]);}}}
  const [target,minMoves]=[...depths].filter(([v])=>v>0&&v!==caps[0]&&v!==caps[1]).sort((a,b)=>b[1]-a[1])[0];return {caps,target,minMoves};
}
export function sortSolved(tubes:number[][],capacity:number){return tubes.every(t=>!t.length||(t.length===capacity&&t.every(x=>x===t[0])));}
export function makeSort(rank:number,stage:number){
  const colors=2+Math.floor(rank/2),capacity=rank<4?3:4,random=seedRandom(rank*777+stage+9);
  const tubes=Array.from({length:colors+2},(_,i)=>i<colors?Array(capacity).fill(i) as number[]:[]);let prev=[-1,-1];
  for(let t=0;t<40+rank*30;t++){
    const moves:[number,number][]=[];
    // Reverse only legal forward moves: after removing a top ball, its source
    // must be empty or have that same colour. This supplies a solution witness.
    tubes.forEach((src,i)=>{if(!src.length||(src.length>1&&src.at(-1)!==src.at(-2)))return;tubes.forEach((dst,j)=>{if(i!==j&&dst.length<capacity&&!(i===prev[1]&&j===prev[0]))moves.push([i,j]);});});
    if(!moves.length)break;const [a,b]=moves[Math.floor(random()*moves.length)];tubes[b].push(tubes[a].pop()!);prev=[a,b];
  }
  return {tubes,capacity,colors};
}
