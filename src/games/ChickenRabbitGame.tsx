import { useState } from 'react';

interface Props {level:number;config:{params:Record<string,number|string|boolean>};onComplete:(score:number,stars:number)=>void;onFail:(reason:string)=>void}
const animals=[['鸡',2],['兔',4],['甲虫',6],['蜘蛛',8],['螃蟹',10]] as const;

export default function ChickenRabbitGame({config,onComplete}:Props){
  const species=Math.min(5,Number(config.params.species??2));
  const heads=Number(config.params.heads??35),legs=Number(config.params.legs??94);
  const pairSums=String(config.params.pairSums??'').split(',').filter(Boolean).map(Number);
  const [answers,setAnswers]=useState<string[]>(()=>Array(species).fill(''));
  const [message,setMessage]=useState('根据头数、足数和额外线索推理每种动物的数量。');
  const [attempts,setAttempts]=useState(0);
  const submit=()=>{
    const nums=answers.map(Number);setAttempts(x=>x+1);
    if(answers.some(x=>x.trim()==='')||nums.some(x=>!Number.isSafeInteger(x)||x<0)){setMessage('每种动物都要填写非负整数。');return;}
    if(nums.reduce((a,b)=>a+b,0)!==heads){setMessage(`头数应为 ${heads}。`);return;}
    if(nums.reduce((sum,count,i)=>sum+count*animals[i][1],0)!==legs){setMessage(`足数应为 ${legs}。`);return;}
    if(pairSums.some((sum,i)=>nums[i]+nums[i+1]!==sum)){setMessage('还有一条两种动物数量之和的线索不符。');return;}
    onComplete(400+species*150,attempts<2?3:attempts<5?2:1);
  };
  return <section className="curriculum-game"><h2>鸡兔同笼 · 多物种推理</h2>
    <p>笼中共有 {heads} 个头、{legs} 只足。</p>
    {pairSums.map((sum,i)=><p key={i}>另知：{animals[i][0]}与{animals[i+1][0]}共有 {sum} 只。</p>)}
    <div className="curriculum-choices">{animals.slice(0,species).map(([name,feet],i)=><label key={name}>{name}（{feet} 足）<input type="number" min="0" value={answers[i]} onChange={e=>setAnswers(old=>old.map((v,j)=>j===i?e.target.value:v))} aria-label={`${name}的数量`}/></label>)}</div>
    <button className="primary-button" onClick={submit}>核对数量</button><p role="status">{message}</p>
  </section>;
}
