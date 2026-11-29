import { useMemo, useState } from 'react';
import { seedRandom, shuffled } from '@/lib/rankedPuzzles';

interface Props { level:number; config:{params:Record<string,number>}; onComplete:(score:number,stars:number)=>void; onFail:(reason:string)=>void }
const categories=[
  {name:'颜色',values:['红','蓝','绿','黄','白','紫']},
  {name:'宠物',values:['猫','狗','鸟','鱼','马','兔']},
  {name:'饮料',values:['水','茶','奶','果汁','咖啡','可可']},
  {name:'爱好',values:['画画','跑步','阅读','音乐','棋类','园艺']},
  {name:'职业',values:['教师','医生','工程师','作家','厨师','科学家']},
];

export default function EinsteinGame({level,config,onComplete}:Props){
  const rank=Math.max(1,Number(config.params.rank??Math.floor((level-1)/5)));
  const n=rank<3?2:rank<5?3:rank<7?4:rank<10?5:6;
  const categoryCount=rank<4?2:rank<7?3:rank<10?4:5;
  const puzzle=useMemo(()=>{
    const random=seedRandom(level*137+rank*991);
    const answer=categories.slice(0,categoryCount).map(()=>shuffled(Array.from({length:n},(_,i)=>i),random));
    const clues:string[]=[];
    for(let c=0;c<categoryCount;c++){
      const label=(house:number)=>categories[c].values[answer[c][house]];
      if(c===0)clues.push(`第 1 间房子的颜色是${label(0)}。`);
      else clues.push(`${label(0)}与${categories[c-1].values[answer[c-1][0]]}在同一间房子。`);
      for(let house=1;house<n;house++)clues.push(`在${label(house-1)}的房子，紧靠着${label(house)}的房子左边。`);
    }
    return {answer,clues:shuffled(clues,random)};
  },[level,rank,n,categoryCount]);
  const [grid,setGrid]=useState<number[][]>(()=>Array.from({length:categoryCount},()=>Array(n).fill(-1)));
  const [message,setMessage]=useState('点击格子，选择该房子的属性。每个词在每行只使用一次。');
  const [attempts,setAttempts]=useState(0);
  const choose=(c:number,h:number)=>setGrid(old=>old.map((row,i)=>i===c?row.map((value,j)=>j===h?(value+2)%(n+1)-1:value):row));
  const check=()=>{
    setAttempts(x=>x+1);
    const complete=grid.every((row,c)=>row.every((v,h)=>v===puzzle.answer[c][h]));
    if(complete)onComplete(500+n*categoryCount*60,attempts<2?3:attempts<5?2:1);
    else setMessage('还有属性与线索不符。检查每一行的顺序和同一间房子的对应关系。');
  };
  return <section className="curriculum-game">
    <h2>{n} 间房子的逻辑推理</h2>
    <p>{categoryCount} 类属性，每间房子每类各有一项。根据线索填满表格。</p>
    <div className="curriculum-scroll"><table className="einstein-table"><thead><tr><th>属性</th>{Array.from({length:n},(_,i)=><th key={i}>房子 {i+1}</th>)}</tr></thead><tbody>{categories.slice(0,categoryCount).map((category,c)=><tr key={category.name}><th>{category.name}</th>{grid[c].map((value,h)=><td key={h}><button onClick={()=>choose(c,h)} aria-label={`${category.name}，房子${h+1}，${value<0?'未填':category.values[value]}`}>{value<0?'？':category.values[value]}</button></td>)}</tr>)}</tbody></table></div>
    <details open><summary>线索（{puzzle.clues.length} 条）</summary><ol className="einstein-clues">{puzzle.clues.map((clue,i)=><li key={i}>{clue}</li>)}</ol></details>
    <button className="primary-button" onClick={check}>核对推理</button><p role="status">{message}</p>
  </section>;
}
