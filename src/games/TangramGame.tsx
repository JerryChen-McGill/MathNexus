import { useMemo, useState } from 'react';
import { seedRandom, shuffled } from '@/lib/rankedPuzzles';

interface Props { level:number; config:{params:Record<string,number|string|boolean>}; onComplete:(score:number,stars:number)=>void; onFail:(reason:string)=>void }
const pieces=[
  {name:'大三角甲',kind:'large',points:'5,80 50,5 95,80'},
  {name:'大三角乙',kind:'large',points:'5,80 50,5 95,80'},
  {name:'中三角',kind:'medium',points:'15,75 50,20 85,75'},
  {name:'小三角甲',kind:'small',points:'25,70 50,30 75,70'},
  {name:'小三角乙',kind:'small',points:'25,70 50,30 75,70'},
  {name:'正方形',kind:'square',points:'30,30 70,30 70,70 30,70'},
  {name:'平行四边形',kind:'parallelogram',points:'20,35 65,35 80,65 35,65'},
];
const colors=['#3b82f6','#0ea5e9','#8b5cf6','#f59e0b','#ec4899','#06b6d4','#f97316'];

export default function TangramGame({level,config,onComplete}:Props){
  const rank=Math.max(1,Number(config.params.rank??Math.floor((level-1)/5)));
  const count=Math.min(7,rank+1),stage=(level-1)%5;
  const targets=useMemo(()=>{
    const random=seedRandom(rank*173+stage*59);
    return shuffled(Array.from({length:count},(_,i)=>i),random).map((id,i)=>({id,rotation:id===5||rank<4?0:rank<8?(i+stage)%4*90:(i*3+stage+rank)%8*45}));
  },[count,rank,stage]);
  const [selected,setSelected]=useState<number|null>(null);
  const [rotations,setRotations]=useState<number[]>(()=>Array(7).fill(0));
  const [slots,setSlots]=useState<(number|null)[]>(()=>Array(count).fill(null));
  const [message,setMessage]=useState('选一块拼片，调整方向，再点击对应轮廓。');
  const turn=(id:number)=>setRotations(old=>old.map((angle,i)=>i===id?(angle+(rank<8?90:45))%360:angle));
  const place=(slot:number)=>{
    if(selected===null){setMessage('先选一块拼片。');return;}
    if(slots.includes(selected)){setMessage('这块拼片已经放好了。');return;}
    const goal=targets[slot],piece=pieces[selected],expected=pieces[goal.id];
    if(piece.kind!==expected.kind||(piece.kind==='square'?rotations[selected]%90!==goal.rotation%90:rotations[selected]!==goal.rotation)){setMessage('形状、大小或方向与轮廓不符，试着旋转。');return;}
    const next=slots.map((v,i)=>i===slot?selected:v);setSlots(next);setSelected(null);setMessage('放对了！继续完成剩下的轮廓。');
    if(next.every(v=>v!==null))onComplete(500+rank*100,3);
  };
  return <section className="curriculum-game"><h2>七巧板 · 辨认和旋转拼片</h2><p>本关要拼入 {count} 块。选择下方拼片，旋转到轮廓方向，再点击目标位置。</p>
    <div className="tangram-targets">{targets.map((target,i)=><button key={i} className="tangram-slot" onClick={()=>place(i)} aria-label={`目标位置${i+1}`}><svg viewBox="0 0 100 100"><polygon points={pieces[target.id].points} transform={`rotate(${target.rotation} 50 50)`} fill={slots[i]===null?'none':colors[slots[i]]} stroke={slots[i]===null?'#cbd5e1':'white'} strokeWidth="3" strokeDasharray={slots[i]===null?'5 4':undefined}/></svg></button>)}</div>
    <div className="tangram-palette">{pieces.slice(0,count).map((piece,i)=><div key={i} className={selected===i?'selected':''}><button disabled={slots.includes(i)} onClick={()=>setSelected(i)} aria-label={`选择${piece.name}`}><svg viewBox="0 0 100 100"><polygon points={piece.points} transform={`rotate(${rotations[i]} 50 50)`} fill={colors[i]}/></svg><span>{piece.name}</span></button><button disabled={slots.includes(i)} onClick={()=>turn(i)} aria-label={`旋转${piece.name}`}>↻</button></div>)}</div><p role="status">{message}</p>
  </section>;
}
