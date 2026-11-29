export interface FoundationTask { prompt:string; visual:string; options:string[]; correct:string; help:string }
export const foundationIds = ['bloxorz','lighthouse','sudoku','math24','magic-square','sliding-puzzle','nim','number-race','number-bomb','number-pyramid','tangram','hanoi','minesweeper','tic-tac-toe','gomoku','einstein','river-crossing','bash-game','hundred-chicken','chicken-rabbit','sunzi','konigsberg','water-pipes','shikaku','skyscraper','nonogram','killer-sudoku','kakuro','hashi','parking-lot','water-sort','sliding-maze','queens','water-jug','one-stroke','paradox-garden','escape-room','tango','lucky-draw','pinecone-battle','logic-fill','puzzle-challenge'];
export function foundationTask(id:string, stage:number): FoundationTask {
  const n=1+stage%3;
  const count=(icon:string,prompt='数一数，有几个？'):FoundationTask=>({prompt,visual:Array(n).fill(icon).join(' '),options:['1','2','3'],correct:String(n),help:'可以用手指一个一个点着数。'});
  const choose=(prompt:string,visual:string,options:string[],correct:string,help:string):FoundationTask=>({prompt,visual,options,correct,help});
  const match=(shape:string)=>choose('空位里应该放哪个？',`${shape} → □`,['●','▲','■'],shape,'找一找相同的形状。');
  const path=()=>choose('沿着箭头，下一步往哪里走？','● → → 🏁',['←','→','↑'],'→','跟着箭头向右走一步。');
  switch(id){
    case 'math24': return choose('合在一起，一共有几个？','●  +  ● ●',['1','2','3'],'3','把两边的小圆点一起数一数。');
    case 'sudoku': case 'logic-fill': return choose('一行里两个图形不一样，空位放哪个？','●  □',['●','▲'],'▲','这一行已经有圆形了。');
    case 'magic-square': case 'number-pyramid': case 'killer-sudoku': case 'kakuro': return choose('两边合起来有几个？',`${'● '.repeat(n)} + ●`,['2','3','4'],String(n+1),'先数左边，再加上右边的一个。');
    case 'sliding-puzzle': case 'puzzle-challenge': return choose('1、2 后面是什么？','1  2  □',['1','2','3'],'3','一、二、三。');
    case 'number-race': return choose('再向前数一个。',`${n} → □`,['2','3','4'],String(n+1),'在现在的数后面再数一个。');
    case 'number-bomb': return choose('选出和圆点一样多的数字。','● ●',['1','2','3'],'2','一个圆点对应一个数。');
    case 'nim': case 'bash-game': case 'pinecone-battle': return count('🌰','拿走之前，先数数松果。');
    case 'tangram': return match(['▲','■','●'][stage%3]);
    case 'bloxorz': return choose('方块要往哪个方向到终点？','🟧 → 🏁',['←','→','↑'],'→','先练习辨认移动方向。');
    case 'hanoi': return choose('哪个圆片应该放在最上面？','小圆片 ●     大圆片 ⬤',['小圆片 ●','大圆片 ⬤'],'小圆片 ●','小的圆片放在大的圆片上面。');
    case 'lighthouse': return choose('点亮这一格需要什么？','□',['💡','🌳'],'💡','灯泡能照亮身边的格子。');
    case 'minesweeper': return choose('跟着安全标记走，选哪一格？','🟩 ✓     🟥 ✕',['🟩 ✓','🟥 ✕'],'🟩 ✓','绿色的格子是安全的。');
    case 'tic-tac-toe': case 'gomoku': return choose('接着摆，三个相同的连在一起。','● ● □',['●','▲'],'●','让三个圆形排成一条线。');
    case 'einstein': return choose('小猫住在红房子里。它住哪里？','🐱 → 🟥',['🟥','🟦'],'🟥','看一看线索中的颜色。');
    case 'river-crossing': return choose('帮小羊过河，应该坐什么？','🐑  ～～～',['🚣','🌳'],'🚣','坐船可以到达对岸。');
    case 'hundred-chicken': return count('🐥','数一数，要买几只小鸡？');
    case 'chicken-rabbit': return choose('哪一种动物是小兔子？','🐔  🐇',['🐔','🐇'],'🐇','先认识鸡和兔，再学习数它们的脚。');
    case 'sunzi': return choose('两个一组，剩下几个？','（● ●） ●',['0','1','2'],'1','圆圈外还有一个。');
    case 'konigsberg': case 'one-stroke': return path();
    case 'water-pipes': return choose('哪一段水管能接上？','💧 ─ □ ─ 🏁',['─','│'],'─','把横着的水管接起来。');
    case 'shikaku': return choose('这块长方形有几格？','▣ ▣',['1','2','3'],'2','数一数长方形中的格子。');
    case 'skyscraper': return choose('哪座楼更高？','▥     ▤',['三层 ▥','一层 ▤'],'三层 ▥','比较楼层数量。');
    case 'nonogram': return choose('照着图案，空格涂什么？','■ □ ■ → ■ ? ■',['■','□'],'□','照着上面的图案配对。');
    case 'hashi': return choose('用什么把两个小岛连起来？','🏝️   🏝️',['桥 ─','树 🌳'],'桥 ─','一座桥可以连接两个岛。');
    case 'parking-lot': case 'sliding-maze': return path();
    case 'water-sort': return choose('红球应该放到哪个杯子？','🔴 → ?',['🔴 红杯','🔵 蓝杯'],'🔴 红杯','把相同颜色放在一起。');
    case 'queens': return choose('每行一个，第二行还缺几个？','♛ □\n□ □',['0','1','2'],'1','第二行还没有棋子。');
    case 'water-jug': return choose('哪个杯子是满的？','🥛     ∪',['🥛 满杯','∪ 空杯'],'🥛 满杯','认识满和空。');
    case 'paradox-garden': return choose('找一朵黄色的花。','🌻 🌷',['🌻','🌷'],'🌻','根据颜色找到花。');
    case 'escape-room': return count('🔑','数一数钥匙，选出开门数字。');
    case 'tango': return choose('按顺序接下去。','☀️ 🌙 ☀️ □',['☀️','🌙'],'🌙','太阳、月亮，交替出现。');
    case 'lucky-draw': return choose('袋里全是红球，会摸到什么颜色？','🔴 🔴 🔴',['🔴 红色','🔵 蓝色'],'🔴 红色','袋子里只有红色的球。');
    default: throw new Error(`Missing preschool task: ${id}`);
  }
}
