import { useMemo, useState } from 'react';

interface Props { level:number; config:{params:Record<string,number|string|boolean>}; onComplete:(score:number,stars:number)=>void; onFail:(reason:string)=>void }
const names=['狼 🐺','羊 🐑','菜 🥬','狐狸 🦊','鸭 🦆','谷物 🌾','猫 🐈','鸟 🐦','种子 🌱'];
const conflicts:[[number,number],[number,number],[number,number],[number,number],[number,number],[number,number]]=[[0,1],[1,2],[3,4],[4,5],[6,7],[7,8]];

function shortestCrossings(n:number,capacity:number){
  const goal=(1<<n)-1,queue:[[number,number],number][]=[[[0,0],0]],seen=new Set(['0,0']);
  const safe=(mask:number,farmer:number)=>{for(const [a,b] of conflicts)if(a<n&&b<n&&((mask>>a)&1)===((mask>>b)&1)&&((mask>>a)&1)!==farmer)return false;return true;};
  for(let at=0;at<queue.length;at++){
    const [[mask,side],steps]=queue[at];if(mask===goal&&side===1)return steps;
    const available=Array.from({length:n},(_,i)=>i).filter(i=>((mask>>i)&1)===side);
    for(let subset=0;subset<(1<<available.length);subset++){
      const count=Array.from({length:available.length},(_,i)=>(subset>>i)&1).reduce((a,b)=>a+b,0);
      if(count>capacity)continue;
      let next=mask;for(let i=0;i<available.length;i++)if((subset>>i)&1)next^=1<<available[i];
      const nextSide=1-side,key=`${next},${nextSide}`;
      if(safe(next,nextSide)&&!seen.has(key)){seen.add(key);queue.push([[next,nextSide],steps+1]);}
    }
  }
  return Infinity;
}

export default function RiverCrossingGame({level,config,onComplete,onFail}:Props){
  const rank=Math.max(1,Number(config.params.rank??Math.floor((level-1)/5)));
  const stage=Number(config.params.stage??(level-1)%5);
  const shownNames=[...names.slice(stage%names.length),...names.slice(0,stage%names.length)];
  const n=Math.min(names.length,3+Math.floor(rank/2));
  const puzzle=useMemo(()=>{let capacity=Math.min(4,1+Math.floor(rank/3));let optimal=shortestCrossings(n,capacity);while(!Number.isFinite(optimal)&&capacity<n){capacity++;optimal=shortestCrossings(n,capacity);}return {capacity,optimal};},[n,rank]);
  const [mask,setMask]=useState(0),[side,setSide]=useState(0),[selected,setSelected]=useState<number[]>([]),[moves,setMoves]=useState(0);
  const [message,setMessage]=useState('农夫在左岸。选择要带的东西，再点击渡河。');
  const limit=puzzle.optimal+(rank>=8?Math.max(0,12-rank):10);
  const safe=(next:number,farmer:number)=>{for(const [a,b] of conflicts)if(a<n&&b<n&&((next>>a)&1)===((next>>b)&1)&&((next>>a)&1)!==farmer)return false;return true;};
  const toggle=(i:number)=>{if(((mask>>i)&1)!==side)return;setSelected(old=>old.includes(i)?old.filter(x=>x!==i):old.length<puzzle.capacity?[...old,i]:old);};
  const cross=()=>{
    let next=mask;for(const i of selected)next^=1<<i;
    const newSide=1-side;
    if(!safe(next,newSide)){setMessage('农夫离开后，有会发生吃食冲突的组合留在同一岸。换一种组合。');return;}
    const newMoves=moves+1;setMask(next);setSide(newSide);setSelected([]);setMoves(newMoves);
    if(next===(1<<n)-1&&newSide===1){onComplete(500+n*100, newMoves<=puzzle.optimal?3:newMoves<=puzzle.optimal+3?2:1);return;}
    if(newMoves>=limit){onFail('超过本关渡河次数，请重新规划路线。');return;}
    setMessage(`已经渡河 ${newMoves} 次；农夫在${newSide?'右':'左'}岸。`);
  };
  return <section className="curriculum-game"><h2>安全渡河</h2><p>每次最多带 {puzzle.capacity} 样东西。</p>
    <p>{conflicts.filter(([a,b])=>a<n&&b<n).map(([a,b])=>`${shownNames[a]} — ${shownNames[b]}`).join('；')}</p>
    <p>已用 {moves} / {limit} 次渡河；船在{side?'右':'左'}岸。</p>
    <div className="river-banks"><div><h3>左岸</h3><div className="curriculum-choices">{shownNames.slice(0,n).map((name,i)=>((mask>>i)&1)===0?<button key={i} onClick={()=>toggle(i)} className={selected.includes(i)?'selected':''}>{name}</button>:null)}</div></div><div><h3>右岸</h3><div className="curriculum-choices">{shownNames.slice(0,n).map((name,i)=>((mask>>i)&1)===1?<button key={i} onClick={()=>toggle(i)} className={selected.includes(i)?'selected':''}>{name}</button>:null)}</div></div></div>
    <button className="primary-button" onClick={cross}>🚣 农夫渡河 {side?'←':'→'}</button><p role="status">{message}</p>
  </section>;
}
