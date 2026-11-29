import { useMemo, useState } from 'react';
import { makeGraph } from '@/lib/rankedPuzzles';

interface Props { level:number; config:{params:Record<string,number>}; onComplete:(score:number,stars:number)=>void; onFail:(reason:string)=>void }

export default function KonigsbergGame({level,config,onComplete}:Props){
  const rank=Math.max(1,Number(config.params.rank??Math.floor((level-1)/5)));
  const graph=useMemo(()=>{
    const base=makeGraph(rank,(level-1)%5);
    const edges=base.edges.map(e=>({from:e.a,to:e.b}));
    // Graphs alternate between circuits, open trails and impossible trails.
    if(rank%4===0)edges.push({from:0,to:2},{from:1,to:3});
    else if(rank%3===0)edges.push({from:0,to:Math.floor(base.n/2)});
    return {n:base.n,edges};
  },[rank,level]);
  const odd=Array.from({length:graph.n},(_,i)=>graph.edges.filter(e=>e.from===i||e.to===i).length%2).reduce((a,b)=>a+b,0);
  const hasEulerTrail=odd<=2;
  const [used,setUsed]=useState<boolean[]>(()=>graph.edges.map(()=>false));
  const [current,setCurrent]=useState<number|null>(null);
  const [message,setMessage]=useState('选一个节点开始，走完所有桥；每座桥只能走一次。');
  const points=Array.from({length:graph.n},(_,i)=>({x:150+115*Math.cos(i*Math.PI*2/graph.n),y:150+115*Math.sin(i*Math.PI*2/graph.n)}));
  const select=(next:number)=>{
    if(current===null){setCurrent(next);return;}
    const index=graph.edges.findIndex((e,i)=>!used[i]&&((e.from===current&&e.to===next)||(e.to===current&&e.from===next)));
    if(index<0){setMessage('两个点之间没有尚未走过的桥。');return;}
    const updated=used.map((value,i)=>i===index?true:value);
    setUsed(updated);setCurrent(next);
    if(updated.every(Boolean))onComplete(600+rank*100,3);
    else setMessage(`已走 ${updated.filter(Boolean).length} / ${graph.edges.length} 座桥。`);
  };
  return <section className="curriculum-game">
    <h2>一笔走桥</h2><p>{graph.n} 个陆地，{graph.edges.length} 座桥。观察各点连着几座桥，判断能否一笔走完。</p>
    <p className="text-sm text-[var(--black-6)]">{odd===0?'所有陆地连接偶数座桥，可以从任意点出发并回到起点。':odd===2?'恰有两个陆地连接奇数座桥，可以从其中一个出发、在另一个结束。':`${odd} 个陆地连接奇数座桥，无法一笔走完。`}</p>
    <svg viewBox="0 0 300 300" className="curriculum-graph" aria-label="桥梁图">
      {graph.edges.map((edge,i)=>{
        const a=points[edge.from],b=points[edge.to];
        const parallel=graph.edges.slice(0,i).filter(e=>(e.from===edge.from&&e.to===edge.to)||(e.from===edge.to&&e.to===edge.from)).length;
        const offset=parallel*7,dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);
        return <line key={i} x1={a.x-dy/len*offset} y1={a.y+dx/len*offset} x2={b.x-dy/len*offset} y2={b.y+dx/len*offset} stroke={used[i]?'#22c55e':'#94a3b8'} strokeWidth="3"/>;
      })}
      {points.map((point,i)=><g key={i} role="button" tabIndex={0} aria-label={`节点 ${i+1}`} onClick={()=>select(i)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(i);}}} style={{cursor:'pointer'}}><circle cx={point.x} cy={point.y} r="16" fill={current===i?'#fbbf24':'#334155'} stroke="#e2e8f0" strokeWidth="2"/><text x={point.x} y={point.y+5} textAnchor="middle" fill="white" fontSize="15">{i+1}</text></g>)}
    </svg>
    {!hasEulerTrail&&<button className="secondary-button" onClick={()=>onComplete(600+rank*100,3)}>确认无法一笔走完</button>}
    <p role="status">{message}</p>
  </section>;
}
