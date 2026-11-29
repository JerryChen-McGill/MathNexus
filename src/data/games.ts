import { lighthouseLevels } from './lighthouse';
import { bloxorzLevels } from './bloxorz';
import { curriculumParams } from './curriculum';

export type GameCategory = 'number' | 'geometry' | 'logic' | 'strategy' | 'classic';

export interface GameInfo {
  id: string;
  name: string;
  description: string;
  category: GameCategory;
  categoryLabel: string;
  difficulty: 'easy' | 'normal' | 'hard';
  image: string;
  levels: number;
  unlockedLevel: number;
  completedLevels: number;
  totalStars: number;
  skills: string[];
}

export interface SkillNode {
  id: string;
  name: string;
  description: string;
  branch: string;
  branchColor: string;
  level: number;
  maxLevel: number;
  unlocked: boolean;
  unlockable: boolean;
  parentIds: string[];
  gameIds: string[];
  cost: number;
}

const normalizedBaseUrl = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export const assetPath = (relativePath: string): string => (
  `${normalizedBaseUrl}${relativePath.replace(/^\/+/, '')}`
);

export const categoryColors: Record<GameCategory, string> = {
  number: '#3B82F6',
  geometry: '#10B981',
  logic: '#8B5CF6',
  strategy: '#F59E0B',
  classic: '#EC4899',
};

export const categoryLabels: Record<GameCategory, string> = {
  number: '数字与算术',
  geometry: '几何与拼图',
  logic: '逻辑与推理',
  strategy: '博弈与策略',
  classic: '古老经典',
};

const newPuzzleGames: GameInfo[] = [
  ['water-pipes','水管工大冒险','旋转管道连接水源与出口。','geometry','normal','spatial-geo-1'],
  ['shikaku','数方 Shikaku','用矩形覆盖棋盘，每个矩形包含一个数字且面积相符。','logic','normal','logic-reasoning-1'],
  ['skyscraper','摩天楼谜题','根据边缘视线提示填入楼层高度。','logic','normal','logic-reasoning-1'],
  ['nonogram','数织像素拼图','根据行列数字提示还原像素图案。','logic','normal','logic-reasoning-1'],
  ['killer-sudoku','杀手数独','结合数独与虚线框求和规则。','number','hard','number-sense-2'],
  ['kakuro','数和 Kakuro','填数满足连续区域的和与不重复规则。','number','hard','number-sense-2'],
  ['hashi','数桥解谜','连接岛屿，使桥的数量符合数字并连通全图。','logic','normal','combinatorics-2'],
  ['parking-lot','停车场规划游戏','移动车辆，为目标车规划驶出路线。','geometry','normal','algo-thinking-1'],
  ['water-sort','彩色倒水大师','倒水整理颜色，让每个容器只装一种颜色。','logic','easy','algo-thinking-1'],
  ['sliding-maze','滑行迷宫','在墙壁与通道间规划抵达出口的路线。','geometry','normal','spatial-geo-1'],
  ['queens','皇后谜题','在棋盘上放置互不攻击的皇后。','logic','normal','logic-reasoning-1'],
  ['water-jug','量杯大师','用量杯操作得到指定容量。','classic','normal','algebra-1'],
  ['one-stroke','一笔画大师','不重复经过线段，一笔完成图形。','geometry','normal','combinatorics-1'],
  ['paradox-garden','悖论花园','从线索与条件中找出满足规则的组合。','logic','hard','logic-reasoning-2'],
  ['escape-room','密室逃脱','观察线索并推理出密码。','logic','normal','logic-reasoning-1'],
  ['tango','符号逻辑 Tango','根据行列和相邻规则摆放符号。','logic','normal','logic-reasoning-1'],
  ['lucky-draw','幸运摸球摊','用概率知识分析抽球结果。','number','easy','prob-stats-1'],
  ['pinecone-battle','松果争夺战','轮流取松果，寻找制胜策略。','strategy','normal','game-theory-1'],
  ['logic-fill','推理填格','结合线索逐格填写符合逻辑条件的数字。','logic','normal','logic-reasoning-1'],
  ['puzzle-challenge','拼图挑战','移动拼图片段，还原完整图案。','geometry','normal','spatial-geo-1'],
].map(([id,name,description,category,difficulty,skill]) => ({ id, name, description, category: category as GameCategory, categoryLabel: categoryLabels[category as GameCategory], difficulty: difficulty as GameInfo['difficulty'], image: assetPath('images/logic.jpg'), levels: 65, unlockedLevel: 1, completedLevels: 0, totalStars: 0, skills: [skill] }));

export const games: GameInfo[] = [
  {
    id: 'bloxorz', name: 'Bloxorz 块推', description: '翻转长方体，绕过脆弱地砖，竖直落入终点洞。',
    category: 'geometry', categoryLabel: '几何与拼图', difficulty: 'normal',
    image: assetPath('images/bloxorz.svg'), levels: 65, unlockedLevel: 1,
    completedLevels: 0, totalStars: 0, skills: ['spatial-geo-1', 'algo-thinking-1'],
  },
  {
    id: 'lighthouse', name: '灯塔解谜', description: '放置灯塔照亮所有白格，在光与影之间寻找逻辑。',
    category: 'logic', categoryLabel: '逻辑与推理', difficulty: 'normal',
    image: assetPath('images/lighthouse.svg'), levels: 65, unlockedLevel: 1,
    completedLevels: 0, totalStars: 0, skills: ['logic-reasoning-1', 'spatial-geo-1'],
  },
  {
    id: 'sudoku',
    name: '数独',
    description: '9×9填数，每行每列每宫不重复，现代最火数学游戏。',
    category: 'number',
    categoryLabel: '数字与算术',
    difficulty: 'normal',
    image: assetPath('images/sudoku.jpg'),
    levels: 65,
    unlockedLevel: 1,
    completedLevels: 0,
    totalStars: 0,
    skills: ['number-sense-1', 'number-sense-2', 'logic-reasoning-1'],
  },
  {
    id: 'math24',
    name: '算24点',
    description: '4个数用加减乘除算出24，中小学经典心算游戏。',
    category: 'number',
    categoryLabel: '数字与算术',
    difficulty: 'easy',
    image: assetPath('images/math24.jpg'),
    levels: 65,
    unlockedLevel: 1,
    completedLevels: 0,
    totalStars: 0,
    skills: ['number-sense-1', 'number-sense-3', 'algo-thinking-1'],
  },
  {
    id: 'magic-square',
    name: '幻方',
    description: '横竖斜和相等，最经典是洛书三阶幻方。',
    category: 'number',
    categoryLabel: '数字与算术',
    difficulty: 'normal',
    image: assetPath('images/magic_square.jpg'),
    levels: 65,
    unlockedLevel: 1,
    completedLevels: 0,
    totalStars: 0,
    skills: ['number-sense-2', 'spatial-geo-1', 'algebra-1'],
  },
  {
    id: 'sliding-puzzle',
    name: '数字华容道',
    description: '1-15滑块归位，经典排序+空间推理。',
    category: 'number',
    categoryLabel: '数字与算术',
    difficulty: 'normal',
    image: assetPath('images/sliding_puzzle.jpg'),
    levels: 65,
    unlockedLevel: 1,
    completedLevels: 0,
    totalStars: 0,
    skills: ['spatial-geo-1', 'algo-thinking-1', 'algo-thinking-2'],
  },
  {
    id: 'nim',
    name: 'Nim游戏',
    description: '取石子博弈，组合博弈论原型游戏。',
    category: 'strategy',
    categoryLabel: '博弈与策略',
    difficulty: 'hard',
    image: assetPath('images/nim.jpg'),
    levels: 65,
    unlockedLevel: 1,
    completedLevels: 0,
    totalStars: 0,
    skills: ['game-theory-1', 'game-theory-2', 'algo-thinking-2'],
  },
  {
    id: 'number-race',
    name: '抢数游戏',
    description: '轮流报数，谁先到目标谁赢，含必胜策略。',
    category: 'strategy',
    categoryLabel: '博弈与策略',
    difficulty: 'normal',
    image: assetPath('images/math24.jpg'),
    levels: 65,
    unlockedLevel: 1,
    completedLevels: 0,
    totalStars: 0,
    skills: ['game-theory-1', 'number-sense-2'],
  },
  {
    id: 'number-bomb',
    name: '数字炸弹',
    description: '猜区间数字，靠概率与二分思想。',
    category: 'number',
    categoryLabel: '数字与算术',
    difficulty: 'easy',
    image: assetPath('images/sudoku.jpg'),
    levels: 65,
    unlockedLevel: 1,
    completedLevels: 0,
    totalStars: 0,
    skills: ['prob-stats-1', 'algo-thinking-1'],
  },
  {
    id: 'number-pyramid',
    name: '数塔',
    description: '下层数字推出上层，锻炼递推思维。',
    category: 'number',
    categoryLabel: '数字与算术',
    difficulty: 'easy',
    image: assetPath('images/magic_square.jpg'),
    levels: 65,
    unlockedLevel: 1,
    completedLevels: 0,
    totalStars: 0,
    skills: ['number-sense-1', 'combinatorics-1'],
  },
  {
    id: 'tangram',
    name: '七巧板',
    description: '7块拼出万千图形，经典几何分割。',
    category: 'geometry',
    categoryLabel: '几何与拼图',
    difficulty: 'normal',
    image: assetPath('images/tangram.jpg'),
    levels: 65,
    unlockedLevel: 1,
    completedLevels: 0,
    totalStars: 0,
    skills: ['spatial-geo-1', 'spatial-geo-2'],
  },
  {
    id: 'hanoi',
    name: '河内塔',
    description: '递归与指数增长的经典模型。',
    category: 'geometry',
    categoryLabel: '几何与拼图',
    difficulty: 'normal',
    image: assetPath('images/hanoi.jpg'),
    levels: 65,
    unlockedLevel: 1,
    completedLevels: 0,
    totalStars: 0,
    skills: ['algo-thinking-2', 'algo-thinking-3', 'combinatorics-1'],
  },
  {
    id: 'minesweeper',
    name: '扫雷',
    description: '概率+逻辑推理，NPC问题原型之一。',
    category: 'logic',
    categoryLabel: '逻辑与推理',
    difficulty: 'normal',
    image: assetPath('images/minesweeper.jpg'),
    levels: 65,
    unlockedLevel: 1,
    completedLevels: 0,
    totalStars: 0,
    skills: ['logic-reasoning-1', 'prob-stats-1', 'prob-stats-2'],
  },
  {
    id: 'tic-tac-toe',
    name: '井字棋',
    description: '最简单的完全信息零和博弈。',
    category: 'strategy',
    categoryLabel: '博弈与策略',
    difficulty: 'easy',
    image: assetPath('images/gomoku.jpg'),
    levels: 65,
    unlockedLevel: 1,
    completedLevels: 0,
    totalStars: 0,
    skills: ['game-theory-1'],
  },
  {
    id: 'gomoku',
    name: '五子棋',
    description: '空间连线，含大量组合策略。',
    category: 'strategy',
    categoryLabel: '博弈与策略',
    difficulty: 'hard',
    image: assetPath('images/gomoku.jpg'),
    levels: 65,
    unlockedLevel: 1,
    completedLevels: 0,
    totalStars: 0,
    skills: ['game-theory-2', 'game-theory-3', 'combinatorics-2'],
  },
  {
    id: 'einstein',
    name: '爱因斯坦谜题',
    description: '多条件排除法，典型逻辑推理题。',
    category: 'logic',
    categoryLabel: '逻辑与推理',
    difficulty: 'hard',
    image: assetPath('images/logic.jpg'),
    levels: 65,
    unlockedLevel: 1,
    completedLevels: 0,
    totalStars: 0,
    skills: ['logic-reasoning-1', 'logic-reasoning-2', 'logic-reasoning-3'],
  },
  {
    id: 'river-crossing',
    name: '过河问题',
    description: '状态空间与逻辑约束经典题。',
    category: 'logic',
    categoryLabel: '逻辑与推理',
    difficulty: 'normal',
    image: assetPath('images/logic.jpg'),
    levels: 65,
    unlockedLevel: 1,
    completedLevels: 0,
    totalStars: 0,
    skills: ['logic-reasoning-1', 'algo-thinking-1'],
  },
  {
    id: 'bash-game',
    name: '巴什博弈',
    description: '取物游戏的数学模型，有明确必胜公式。',
    category: 'strategy',
    categoryLabel: '博弈与策略',
    difficulty: 'normal',
    image: assetPath('images/nim.jpg'),
    levels: 65,
    unlockedLevel: 1,
    completedLevels: 0,
    totalStars: 0,
    skills: ['game-theory-1', 'game-theory-2', 'number-sense-3'],
  },
  {
    id: 'hundred-chicken',
    name: '百鸡问题',
    description: '中国古代不定方程趣题。',
    category: 'classic',
    categoryLabel: '古老经典',
    difficulty: 'normal',
    image: assetPath('images/classic.jpg'),
    levels: 65,
    unlockedLevel: 1,
    completedLevels: 0,
    totalStars: 0,
    skills: ['algebra-1', 'algebra-2'],
  },
  {
    id: 'chicken-rabbit',
    name: '鸡兔同笼',
    description: '经典二元一次方程原型。',
    category: 'classic',
    categoryLabel: '古老经典',
    difficulty: 'easy',
    image: assetPath('images/classic.jpg'),
    levels: 65,
    unlockedLevel: 1,
    completedLevels: 0,
    totalStars: 0,
    skills: ['algebra-1', 'number-sense-2'],
  },
  {
    id: 'sunzi',
    name: '孙子算经',
    description: '中国剩余定理的趣味版。',
    category: 'classic',
    categoryLabel: '古老经典',
    difficulty: 'hard',
    image: assetPath('images/classic.jpg'),
    levels: 65,
    unlockedLevel: 1,
    completedLevels: 0,
    totalStars: 0,
    skills: ['algebra-2', 'algebra-3', 'number-sense-3'],
  },
  {
    id: 'konigsberg',
    name: '七桥问题',
    description: '欧拉开创图论的源头谜题。',
    category: 'classic',
    categoryLabel: '古老经典',
    difficulty: 'normal',
    image: assetPath('images/logic.jpg'),
    levels: 65,
    unlockedLevel: 1,
    completedLevels: 0,
    totalStars: 0,
    skills: ['combinatorics-2', 'combinatorics-3'],
  },
  ...newPuzzleGames,
];

export const skillBranches = [
  { id: 'number-sense', name: '数感', color: '#3B82F6' },
  { id: 'spatial-geo', name: '空间几何', color: '#10B981' },
  { id: 'logic-reasoning', name: '逻辑推理', color: '#8B5CF6' },
  { id: 'game-theory', name: '博弈思维', color: '#F59E0B' },
  { id: 'algebra', name: '代数抽象', color: '#EC4899' },
  { id: 'combinatorics', name: '组合计数', color: '#06B6D4' },
  { id: 'prob-stats', name: '概率统计', color: '#EF4444' },
  { id: 'algo-thinking', name: '算法思维', color: '#F97316' },
];

export const skillNodes: SkillNode[] = [
  // 数感分支
  { id: 'number-sense-1', name: '基础运算', description: '掌握基本算术运算', branch: '数感', branchColor: '#3B82F6', level: 0, maxLevel: 5, unlocked: false, unlockable: true, parentIds: [], gameIds: ['sudoku', 'math24', 'number-pyramid'], cost: 1 },
  { id: 'number-sense-2', name: '速算大师', description: '提升心算速度与准确度', branch: '数感', branchColor: '#3B82F6', level: 0, maxLevel: 5, unlocked: false, unlockable: false, parentIds: ['number-sense-1'], gameIds: ['magic-square', 'sliding-puzzle', 'number-race'], cost: 2 },
  { id: 'number-sense-3', name: '数论入门', description: '理解质数、因数等数论概念', branch: '数感', branchColor: '#3B82F6', level: 0, maxLevel: 5, unlocked: false, unlockable: false, parentIds: ['number-sense-2'], gameIds: ['math24', 'bash-game', 'sunzi'], cost: 3 },
  { id: 'number-sense-4', name: '质数猎人', description: '精通质数性质与应用', branch: '数感', branchColor: '#3B82F6', level: 0, maxLevel: 5, unlocked: false, unlockable: false, parentIds: ['number-sense-3'], gameIds: ['sunzi', 'math24'], cost: 4 },

  // 空间几何分支
  { id: 'spatial-geo-1', name: '平面直觉', description: '培养二维空间感知能力', branch: '空间几何', branchColor: '#10B981', level: 0, maxLevel: 5, unlocked: false, unlockable: true, parentIds: [], gameIds: ['tangram', 'sliding-puzzle', 'magic-square'], cost: 1 },
  { id: 'spatial-geo-2', name: '立体思维', description: '理解三维空间关系', branch: '空间几何', branchColor: '#10B981', level: 0, maxLevel: 5, unlocked: false, unlockable: false, parentIds: ['spatial-geo-1'], gameIds: ['tangram', 'hanoi'], cost: 2 },
  { id: 'spatial-geo-3', name: '对称感知', description: '识别和利用对称性', branch: '空间几何', branchColor: '#10B981', level: 0, maxLevel: 5, unlocked: false, unlockable: false, parentIds: ['spatial-geo-2'], gameIds: ['tangram', 'hanoi'], cost: 3 },

  // 逻辑推理分支
  { id: 'logic-reasoning-1', name: '排除法', description: '通过排除缩小可能性', branch: '逻辑推理', branchColor: '#8B5CF6', level: 0, maxLevel: 5, unlocked: false, unlockable: true, parentIds: [], gameIds: ['sudoku', 'minesweeper', 'river-crossing', 'einstein'], cost: 1 },
  { id: 'logic-reasoning-2', name: '假设验证', description: '假设-推导-验证的推理链', branch: '逻辑推理', branchColor: '#8B5CF6', level: 0, maxLevel: 5, unlocked: false, unlockable: false, parentIds: ['logic-reasoning-1'], gameIds: ['minesweeper', 'einstein'], cost: 2 },
  { id: 'logic-reasoning-3', name: '信息论', description: '从信息中提取最大价值', branch: '逻辑推理', branchColor: '#8B5CF6', level: 0, maxLevel: 5, unlocked: false, unlockable: false, parentIds: ['logic-reasoning-2'], gameIds: ['einstein'], cost: 3 },

  // 博弈思维分支
  { id: 'game-theory-1', name: '零和博弈', description: '理解竞争性博弈基本策略', branch: '博弈思维', branchColor: '#F59E0B', level: 0, maxLevel: 5, unlocked: false, unlockable: true, parentIds: [], gameIds: ['tic-tac-toe', 'nim', 'number-race', 'bash-game'], cost: 1 },
  { id: 'game-theory-2', name: '纳什均衡', description: '寻找博弈中的稳定策略', branch: '博弈思维', branchColor: '#F59E0B', level: 0, maxLevel: 5, unlocked: false, unlockable: false, parentIds: ['game-theory-1'], gameIds: ['nim', 'bash-game', 'gomoku'], cost: 2 },
  { id: 'game-theory-3', name: '组合博弈', description: '复杂博弈中的最优决策', branch: '博弈思维', branchColor: '#F59E0B', level: 0, maxLevel: 5, unlocked: false, unlockable: false, parentIds: ['game-theory-2'], gameIds: ['gomoku'], cost: 3 },

  // 代数抽象分支
  { id: 'algebra-1', name: '方程思维', description: '用方程描述和解决问题', branch: '代数抽象', branchColor: '#EC4899', level: 0, maxLevel: 5, unlocked: false, unlockable: true, parentIds: [], gameIds: ['chicken-rabbit', 'hundred-chicken', 'magic-square'], cost: 1 },
  { id: 'algebra-2', name: '不定方程', description: '处理多解方程问题', branch: '代数抽象', branchColor: '#EC4899', level: 0, maxLevel: 5, unlocked: false, unlockable: false, parentIds: ['algebra-1'], gameIds: ['hundred-chicken', 'sunzi'], cost: 2 },
  { id: 'algebra-3', name: '抽象代数', description: '群、环、域的初步概念', branch: '代数抽象', branchColor: '#EC4899', level: 0, maxLevel: 5, unlocked: false, unlockable: false, parentIds: ['algebra-2'], gameIds: ['sunzi'], cost: 3 },

  // 组合计数分支
  { id: 'combinatorics-1', name: '排列组合', description: '基础的计数原理', branch: '组合计数', branchColor: '#06B6D4', level: 0, maxLevel: 5, unlocked: false, unlockable: true, parentIds: [], gameIds: ['number-pyramid', 'hanoi'], cost: 1 },
  { id: 'combinatorics-2', name: '递推关系', description: '用递推解决复杂问题', branch: '组合计数', branchColor: '#06B6D4', level: 0, maxLevel: 5, unlocked: false, unlockable: false, parentIds: ['combinatorics-1'], gameIds: ['gomoku', 'konigsberg'], cost: 2 },
  { id: 'combinatorics-3', name: '图论基础', description: '节点与边的网络分析', branch: '组合计数', branchColor: '#06B6D4', level: 0, maxLevel: 5, unlocked: false, unlockable: false, parentIds: ['combinatorics-2'], gameIds: ['konigsberg'], cost: 3 },

  // 概率统计分支
  { id: 'prob-stats-1', name: '概率直觉', description: '对概率的基本感知', branch: '概率统计', branchColor: '#EF4444', level: 0, maxLevel: 5, unlocked: false, unlockable: true, parentIds: [], gameIds: ['number-bomb', 'minesweeper'], cost: 1 },
  { id: 'prob-stats-2', name: '条件概率', description: '在已知条件下更新概率', branch: '概率统计', branchColor: '#EF4444', level: 0, maxLevel: 5, unlocked: false, unlockable: false, parentIds: ['prob-stats-1'], gameIds: ['minesweeper'], cost: 2 },
  { id: 'prob-stats-3', name: '贝叶斯思维', description: '用证据更新信念', branch: '概率统计', branchColor: '#EF4444', level: 0, maxLevel: 5, unlocked: false, unlockable: false, parentIds: ['prob-stats-2'], gameIds: ['minesweeper', 'number-bomb'], cost: 3 },

  // 算法思维分支
  { id: 'algo-thinking-1', name: '贪心策略', description: '每步都选当前最优', branch: '算法思维', branchColor: '#F97316', level: 0, maxLevel: 5, unlocked: false, unlockable: true, parentIds: [], gameIds: ['sliding-puzzle', 'river-crossing', 'number-bomb'], cost: 1 },
  { id: 'algo-thinking-2', name: '分治法', description: '将大问题分解为小问题', branch: '算法思维', branchColor: '#F97316', level: 0, maxLevel: 5, unlocked: false, unlockable: false, parentIds: ['algo-thinking-1'], gameIds: ['nim', 'sliding-puzzle', 'hanoi'], cost: 2 },
  { id: 'algo-thinking-3', name: '动态规划', description: '记忆化搜索最优解', branch: '算法思维', branchColor: '#F97316', level: 0, maxLevel: 5, unlocked: false, unlockable: false, parentIds: ['algo-thinking-2'], gameIds: ['hanoi'], cost: 3 },
  { id: 'algo-thinking-4', name: '递归大师', description: '精通递归思维与应用', branch: '算法思维', branchColor: '#F97316', level: 0, maxLevel: 5, unlocked: false, unlockable: false, parentIds: ['algo-thinking-3'], gameIds: ['hanoi', 'sliding-puzzle'], cost: 4 },
];

const baseLevelConfigs: Record<string, Array<{ name: string; params: Record<string, number | string | boolean> }>> = {
  bloxorz: bloxorzLevels.map((puzzle, i) => ({ name: puzzle.name, params: { puzzleIndex: i, timeLimit: 0 } })),
  lighthouse: lighthouseLevels.map((puzzle, i) => ({ name: puzzle.name, params: { puzzleIndex: i, size: i + 2, timeLimit: 0 } })),
  'number-pyramid': [
    { name: '数塔初识', params: { size: 3, timeLimit: 0 } },
    { name: '三层练习', params: { size: 3, timeLimit: 300 } },
    { name: '四层探索', params: { size: 4, timeLimit: 360 } },
    { name: '四层进阶', params: { size: 4, timeLimit: 300 } },
    { name: '五层挑战', params: { size: 5, timeLimit: 420 } },
    { name: '五层进阶', params: { size: 5, timeLimit: 360 } },
    { name: '六层探索', params: { size: 6, timeLimit: 480 } },
    { name: '六层进阶', params: { size: 6, timeLimit: 420 } },
    { name: '七层挑战', params: { size: 7, timeLimit: 540 } },
    { name: '八层发现', params: { size: 8, timeLimit: 600 } },
  ],
  sudoku: [
    { name: '初识数独', params: { size: 4, prefill: 8, timeLimit: 0 } },
    { name: '基础练习', params: { size: 6, prefill: 12, timeLimit: 600 } },
    { name: '标准入门', params: { size: 9, prefill: 40, timeLimit: 900 } },
    { name: '进阶挑战', params: { size: 9, prefill: 32, timeLimit: 720 } },
    { name: '困难模式', params: { size: 9, prefill: 28, timeLimit: 600 } },
    { name: '专家级', params: { size: 9, prefill: 24, timeLimit: 600 } },
    { name: '大师级', params: { size: 9, prefill: 22, timeLimit: 480 } },
    { name: '极限挑战', params: { size: 9, prefill: 20, timeLimit: 480 } },
    { name: '噩梦模式', params: { size: 9, prefill: 17, timeLimit: 360 } },
    { name: '数独之神', params: { size: 9, prefill: 17, timeLimit: 300 } },
  ],
  'math24': [
    { name: '心算启蒙', params: { maxNum: 5, questions: 3, timeLimit: 0 } },
    { name: '基础运算', params: { maxNum: 9, questions: 5, timeLimit: 300 } },
    { name: '进阶挑战', params: { maxNum: 10, questions: 5, timeLimit: 300 } },
    { name: '时间压力', params: { maxNum: 10, questions: 5, timeLimit: 180 } },
    { name: '高手之路', params: { maxNum: 13, questions: 5, timeLimit: 240 } },
    { name: '扑克大师', params: { maxNum: 13, questions: 8, timeLimit: 180 } },
    { name: '极速心算', params: { maxNum: 13, questions: 5, timeLimit: 120 } },
    { name: '专家模式', params: { maxNum: 20, questions: 8, timeLimit: 180 } },
    { name: '大师挑战', params: { maxNum: 20, questions: 10, timeLimit: 120 } },
    { name: '24点之神', params: { maxNum: 50, questions: 10, timeLimit: 120 } },
  ],
  'magic-square': [
    { name: '洛书之谜', params: { size: 3, prefill: 6, timeLimit: 0 } },
    { name: '三阶入门', params: { size: 3, prefill: 5, timeLimit: 900 } },
    { name: '三阶挑战', params: { size: 3, prefill: 3, timeLimit: 720 } },
    { name: '五阶初试', params: { size: 5, prefill: 18, timeLimit: 1500 } },
    { name: '五阶练习', params: { size: 5, prefill: 15, timeLimit: 1320 } },
    { name: '五阶进阶', params: { size: 5, prefill: 12, timeLimit: 1200 } },
    { name: '五阶大师', params: { size: 5, prefill: 10, timeLimit: 1080 } },
    { name: '七阶挑战', params: { size: 7, prefill: 28, timeLimit: 2100 } },
    { name: '七阶极限', params: { size: 7, prefill: 24, timeLimit: 1800 } },
    { name: '幻方之神', params: { size: 7, prefill: 20, timeLimit: 1500 } },
  ],
  'sliding-puzzle': [
    { name: '2×2热身', params: { size: 2, shuffle: 10, timeLimit: 0 } },
    { name: '3×3入门', params: { size: 3, shuffle: 50, timeLimit: 300 } },
    { name: '3×3进阶', params: { size: 3, shuffle: 100, timeLimit: 180 } },
    { name: '3×3竞速', params: { size: 3, shuffle: 100, timeLimit: 120 } },
    { name: '4×4入门', params: { size: 4, shuffle: 200, timeLimit: 480 } },
    { name: '4×4进阶', params: { size: 4, shuffle: 300, timeLimit: 300 } },
    { name: '4×4竞速', params: { size: 4, shuffle: 300, timeLimit: 180 } },
    { name: '5×5挑战', params: { size: 5, shuffle: 500, timeLimit: 600 } },
    { name: '5×5竞速', params: { size: 5, shuffle: 500, timeLimit: 300 } },
    { name: '华容道之神', params: { size: 5, shuffle: 1000, timeLimit: 180 } },
  ],
  'minesweeper': [
    { name: '扫雷教学', params: { width: 5, height: 5, mines: 3, timeLimit: 0 } },
    { name: '基础训练', params: { width: 8, height: 8, mines: 10, timeLimit: 600 } },
    { name: '初级挑战', params: { width: 9, height: 9, mines: 10, timeLimit: 600 } },
    { name: '九阶进阶', params: { width: 9, height: 9, mines: 15, timeLimit: 600 } },
    { name: '中级入门', params: { width: 16, height: 16, mines: 30, timeLimit: 900 } },
    { name: '中级挑战', params: { width: 16, height: 16, mines: 40, timeLimit: 900 } },
    { name: '中级专家', params: { width: 16, height: 16, mines: 50, timeLimit: 840 } },
    { name: '专家入门', params: { width: 30, height: 16, mines: 70, timeLimit: 1200 } },
    { name: '专家挑战', params: { width: 30, height: 16, mines: 85, timeLimit: 1100 } },
    { name: '专家级', params: { width: 30, height: 16, mines: 99, timeLimit: 1000 } },
  ],
  'tic-tac-toe': [
    { name: '新手教程', params: { size: 3, win: 3, depth: 0 } },
    { name: '初级对战', params: { size: 3, win: 3, depth: 1 } },
    { name: '中级挑战', params: { size: 3, win: 3, depth: 2 } },
    { name: '高级对战', params: { size: 3, win: 3, depth: 3 } },
    { name: '策略挑战', params: { size: 3, win: 3, depth: 4 } },
    { name: '4×4变体', params: { size: 4, win: 3, depth: 2 } },
    { name: '4×4四连', params: { size: 4, win: 4, depth: 3 } },
    { name: '5×5五连', params: { size: 5, win: 4, depth: 3 } },
    { name: '大棋盘', params: { size: 5, win: 5, depth: 3 } },
    { name: '井字棋大师', params: { size: 3, win: 3, depth: 4 } },
  ],
  'gomoku': [
    { name: '入门教学', params: { size: 15, win: 5, depth: 0 } },
    { name: '初级对战', params: { size: 15, win: 5, depth: 1 } },
    { name: '中级挑战', params: { size: 15, win: 5, depth: 2 } },
    { name: '禁手规则', params: { size: 15, win: 5, depth: 3 } },
    { name: '高级对战', params: { size: 15, win: 5, depth: 4 } },
    { name: '限时挑战', params: { size: 15, win: 5, depth: 3, moveTime: 30 } },
    { name: '专家级', params: { size: 15, win: 5, depth: 3, moveTime: 20 } },
    { name: '大师级', params: { size: 15, win: 5, depth: 4, moveTime: 15 } },
    { name: '极限挑战', params: { size: 15, win: 5, depth: 4, moveTime: 10 } },
    { name: '五子棋之神', params: { size: 15, win: 5, depth: 4, moveTime: 5 } },
  ],
  'nim': [
    { name: '单堆入门', params: { piles: 1, maxStones: 10, variant: 0 } },
    { name: '双堆入门', params: { piles: 2, maxStones: 10, variant: 0 } },
    { name: '三堆经典', params: { piles: 3, maxStones: 10, variant: 0 } },
    { name: 'Misère变体', params: { piles: 3, maxStones: 10, variant: 1 } },
    { name: '大数挑战', params: { piles: 3, maxStones: 30, variant: 0 } },
    { name: '多堆挑战', params: { piles: 4, maxStones: 20, variant: 0 } },
    { name: '五堆大师', params: { piles: 5, maxStones: 20, variant: 0 } },
    { name: 'Misère大师', params: { piles: 5, maxStones: 20, variant: 1 } },
    { name: '极限配置', params: { piles: 5, maxStones: 50, variant: 0 } },
    { name: 'Nim之神', params: { piles: 6, maxStones: 50, variant: 2 } },
  ],
  'hanoi': [
    { name: '双盘练习', params: { disks: 2, timeLimit: 0, optimal: true } },
    { name: '三盘入门', params: { disks: 3, timeLimit: 300, optimal: false } },
    { name: '三盘最优', params: { disks: 3, timeLimit: 180, optimal: true } },
    { name: '四盘挑战', params: { disks: 4, timeLimit: 480, optimal: false } },
    { name: '四盘最优', params: { disks: 4, timeLimit: 300, optimal: true } },
    { name: '五盘挑战', params: { disks: 5, timeLimit: 600, optimal: false } },
    { name: '五盘最优', params: { disks: 5, timeLimit: 480, optimal: true } },
    { name: '六盘大师', params: { disks: 6, timeLimit: 900, optimal: false } },
    { name: '六盘极限', params: { disks: 6, timeLimit: 600, optimal: true } },
    { name: '七盘之神', params: { disks: 7, timeLimit: 900, optimal: true } },
  ],
  'tangram': [
    { name: '认识七巧板', params: { target: 'square', timeLimit: 0 } },
    { name: '基础图形', params: { target: 'triangle', timeLimit: 300 } },
    { name: '简单形状', params: { target: 'rectangle', timeLimit: 300 } },
    { name: '动物入门', params: { target: 'fish', timeLimit: 480 } },
    { name: '动物进阶', params: { target: 'bird', timeLimit: 480 } },
    { name: '人物入门', params: { target: 'person', timeLimit: 600 } },
    { name: '人物进阶', params: { target: 'runner', timeLimit: 600 } },
    { name: '复杂图形', params: { target: 'house', timeLimit: 720 } },
    { name: '大师挑战', params: { target: 'bridge', timeLimit: 720 } },
    { name: '七巧板之神', params: { target: 'free', timeLimit: 900 } },
  ],
  'number-bomb': [
    { name: '1到10', params: { max: 10, guesses: 0, timeLimit: 0 } },
    { name: '1到50', params: { max: 50, guesses: 0, timeLimit: 0 } },
    { name: '1到100', params: { max: 100, guesses: 0, timeLimit: 0 } },
    { name: '1到500', params: { max: 500, guesses: 9, timeLimit: 120 } },
    { name: '1到1000', params: { max: 1000, guesses: 10, timeLimit: 120 } },
    { name: '1到10000', params: { max: 10000, guesses: 14, timeLimit: 180 } },
    { name: '1到10万', params: { max: 100000, guesses: 17, timeLimit: 180 } },
    { name: '1到100万', params: { max: 1000000, guesses: 20, timeLimit: 240 } },
    { name: '1到1亿', params: { max: 100000000, guesses: 27, timeLimit: 300 } },
    { name: '数字炸弹之神', params: { max: 1000000000, guesses: 30, timeLimit: 300 } },
  ],
  'bash-game': [
    { name: '入门', params: { total: 10, maxTake: 3, timeLimit: 0 } },
    { name: '基础', params: { total: 21, maxTake: 3, timeLimit: 0 } },
    { name: '进阶', params: { total: 50, maxTake: 5, timeLimit: 0 } },
    { name: '大师', params: { total: 100, maxTake: 10, timeLimit: 0 } },
    { name: '极限100', params: { total: 100, maxTake: 5, timeLimit: 0 } },
    { name: '极限200', params: { total: 200, maxTake: 7, timeLimit: 0 } },
    { name: '极限500', params: { total: 500, maxTake: 10, timeLimit: 0 } },
    { name: '极速模式', params: { total: 100, maxTake: 5, timeLimit: 120 } },
    { name: '双重限制', params: { total: 200, maxTake: 7, timeLimit: 180 } },
    { name: '巴什之神', params: { total: 1000, maxTake: 20, timeLimit: 300 } },
  ],
  'einstein': [
    { name: '简单推理', params: { clues: 3, attrs: 3, timeLimit: 0 } },
    { name: '基础逻辑', params: { clues: 4, attrs: 4, timeLimit: 600 } },
    { name: '经典谜题', params: { clues: 5, attrs: 5, timeLimit: 900 } },
    { name: '进阶推理', params: { clues: 6, attrs: 5, timeLimit: 900 } },
    { name: '复杂条件', params: { clues: 7, attrs: 5, timeLimit: 1200 } },
    { name: '多属性推理', params: { clues: 8, attrs: 6, timeLimit: 1500 } },
    { name: '大师挑战', params: { clues: 10, attrs: 6, timeLimit: 1800 } },
    { name: '极限谜题', params: { clues: 12, attrs: 6, timeLimit: 2400 } },
    { name: '噩梦难度', params: { clues: 15, attrs: 7, timeLimit: 3000 } },
    { name: '爱因斯坦之神', params: { clues: 20, attrs: 7, timeLimit: 3600 } },
  ],
  'river-crossing': [
    { name: '狼羊菜', params: { puzzle: 'wolf-goat-cabbage', timeLimit: 0 } },
    { name: '传教士', params: { puzzle: 'missionaries', timeLimit: 300 } },
    { name: '四人过桥', params: { puzzle: 'bridge-torch', timeLimit: 300 } },
    { name: '鬼夫妻', params: { puzzle: 'ghost-couples', timeLimit: 480 } },
    { name: '五人过桥', params: { puzzle: 'bridge-five', timeLimit: 480 } },
    { name: '复杂渡河', params: { puzzle: 'complex', timeLimit: 600 } },
    { name: '限时挑战', params: { puzzle: 'timed', timeLimit: 480 } },
    { name: '多约束', params: { puzzle: 'multi', timeLimit: 720 } },
    { name: '极限渡河', params: { puzzle: 'extreme', timeLimit: 900 } },
    { name: '过河大师', params: { puzzle: 'master', timeLimit: 1200 } },
  ],
  'number-race': [
    { name: '抢10', params: { target: 10, maxStep: 2, variant: 0 } },
    { name: '抢20', params: { target: 20, maxStep: 2, variant: 0 } },
    { name: '经典抢30', params: { target: 30, maxStep: 3, variant: 0 } },
    { name: '抢30进阶', params: { target: 30, maxStep: 3, variant: 1 } },
    { name: '抢50', params: { target: 50, maxStep: 3, variant: 0 } },
    { name: '大步抢50', params: { target: 50, maxStep: 5, variant: 0 } },
    { name: '抢100', params: { target: 100, maxStep: 3, variant: 0 } },
    { name: '抢100进阶', params: { target: 100, maxStep: 5, variant: 1 } },
    { name: '自定义噩梦', params: { target: 200, maxStep: 10, variant: 0 } },
    { name: '博弈论大师', params: { target: 500, maxStep: 20, variant: 2 } },
  ],
  'hundred-chicken': [
    { name: '百鸡入门', params: { rooster: 5, hen: 3, chick3: 1, total: 100, money: 100, timeLimit: 0 } },
    { name: '百鸡变体', params: { rooster: 5, hen: 3, chick3: 1, total: 50, money: 50, timeLimit: 300 } },
    { name: '复杂定价', params: { rooster: 4, hen: 2, chick3: 1, total: 100, money: 100, timeLimit: 300 } },
    { name: '小数限制', params: { rooster: 5, hen: 3, chick3: 1, total: 30, money: 30, timeLimit: 300 } },
    { name: '大数挑战', params: { rooster: 5, hen: 3, chick3: 1, total: 200, money: 200, timeLimit: 480 } },
    { name: '多种家禽', params: { rooster: 5, hen: 3, chick3: 1, total: 100, money: 100, timeLimit: 480 } },
    { name: '限时挑战', params: { rooster: 5, hen: 3, chick3: 1, total: 100, money: 100, timeLimit: 180 } },
    { name: '逆向问题', params: { rooster: 5, hen: 3, chick3: 1, total: 100, money: 100, timeLimit: 360 } },
    { name: '极限变体', params: { rooster: 7, hen: 4, chick3: 1, total: 100, money: 100, timeLimit: 480 } },
    { name: '百鸡之神', params: { rooster: 5, hen: 3, chick3: 1, total: 500, money: 500, timeLimit: 600 } },
  ],
  'chicken-rabbit': [
    { name: '经典问题', params: { heads: 35, legs: 94, timeLimit: 0 } },
    { name: '简单数字', params: { heads: 10, legs: 28, timeLimit: 180 } },
    { name: '大数挑战', params: { heads: 100, legs: 274, timeLimit: 240 } },
    { name: '三物种', params: { heads: 20, legs: 60, timeLimit: 300 } },
    { name: '变体问题', params: { heads: 50, legs: 140, timeLimit: 300 } },
    { name: '限时挑战', params: { heads: 35, legs: 94, timeLimit: 120 } },
    { name: '多约束', params: { heads: 100, legs: 300, timeLimit: 360 } },
    { name: '复杂变体', params: { heads: 200, legs: 580, timeLimit: 480 } },
    { name: '极限挑战', params: { heads: 500, legs: 1400, timeLimit: 600 } },
    { name: '鸡兔之神', params: { heads: 1000, legs: 2800, timeLimit: 600 } },
  ],
  'sunzi': [
    { name: '经典问题', params: { mod3: 2, mod5: 3, mod7: 2, timeLimit: 0 } },
    { name: '简单变体', params: { mod3: 1, mod5: 2, mod7: 3, timeLimit: 300 } },
    { name: '进阶挑战', params: { mod3: 2, mod5: 1, mod7: 4, timeLimit: 300 } },
    { name: '更多模数', params: { mod3: 1, mod5: 1, mod7: 1, mod11: 1, timeLimit: 480 } },
    { name: '大数余数', params: { mod3: 2, mod5: 3, mod7: 2, timeLimit: 300 } },
    { name: '多模数', params: { mod3: 1, mod5: 2, mod7: 3, mod11: 4, timeLimit: 480 } },
    { name: '限时挑战', params: { mod3: 2, mod5: 3, mod7: 2, timeLimit: 180 } },
    { name: '复杂变体', params: { mod3: 2, mod5: 4, mod7: 3, mod11: 5, timeLimit: 480 } },
    { name: '极限挑战', params: { mod3: 1, mod5: 1, mod7: 1, mod11: 1, mod13: 1, timeLimit: 600 } },
    { name: '孙子之神', params: { mod3: 2, mod5: 3, mod7: 2, mod11: 5, mod13: 7, timeLimit: 600 } },
  ],
  'konigsberg': [
    { name: '经典七桥', params: { bridges: 7, nodes: 4, timeLimit: 0 } },
    { name: '五桥问题', params: { bridges: 5, nodes: 4, timeLimit: 180 } },
    { name: '八桥变体', params: { bridges: 8, nodes: 5, timeLimit: 240 } },
    { name: '多节点图', params: { bridges: 10, nodes: 6, timeLimit: 300 } },
    { name: '欧拉路径', params: { bridges: 6, nodes: 5, timeLimit: 300 } },
    { name: '复杂网络', params: { bridges: 12, nodes: 7, timeLimit: 360 } },
    { name: '哈密尔顿', params: { bridges: 9, nodes: 6, timeLimit: 360 } },
    { name: '图论挑战', params: { bridges: 15, nodes: 8, timeLimit: 480 } },
    { name: '极限网络', params: { bridges: 20, nodes: 10, timeLimit: 600 } },
    { name: '图论之神', params: { bridges: 25, nodes: 12, timeLimit: 720 } },
  ],
  ...Object.fromEntries(['water-pipes','shikaku','skyscraper','nonogram','killer-sudoku','kakuro','hashi','parking-lot','water-sort','sliding-maze','queens','water-jug','one-stroke','paradox-garden','escape-room','tango','lucky-draw','pinecone-battle','logic-fill','puzzle-challenge'].map(id => [id, Array.from({ length: 10 }, (_, i) => ({ name: ['入门','基础练习','进阶挑战','路线规划','逻辑训练','限时挑战','复杂变体','专家挑战','极限挑战','大师关'][i], params: { level: i + 1, timeLimit: i < 2 ? 0 : 300 + i * 60 } }))])),
};

export const chapterNames = ['幼儿园', '小学生', '中学生', '高中生', '大学生', '研究生', '博士生', '博士后', '副教授', '教授', '数学家', '天才', '数学之王'];

// All five levels in a chapter intentionally share one difficulty band.
// Chapters use progressively stronger templates; the final ranks extend the
// last scalable template instead of silently repeating it.
export const levelConfigs: Record<string, Array<{ name: string; params: Record<string, number | string | boolean> }>> =
  Object.fromEntries(Object.entries(baseLevelConfigs).map(([gameId, templates]) => [gameId,
    Array.from({ length: chapterNames.length * 5 }, (_, index) => {
      const chapter = Math.floor(index / 5);
      const stage = index % 5;
      const templateIndex = Math.min(templates.length - 1, chapter);
      const template = templates[templateIndex];
      const params = { ...template.params };
      const extraRanks = Math.max(0, chapter - (templates.length - 1));
      if (extraRanks) {
        for (const key of ['size', 'disks', 'piles', 'mines', 'bridges', 'nodes', 'maxStones', 'total', 'max', 'maxNum', 'shuffle', 'depth', 'level', 'puzzleIndex', 'target']) {
          if (typeof params[key] === 'number') params[key] += extraRanks;
        }
        if (typeof params.prefill === 'number') params.prefill = Math.max(4, params.prefill - extraRanks * 2);
        if (typeof params.timeLimit === 'number' && params.timeLimit > 0) params.timeLimit = Math.max(30, params.timeLimit - extraRanks * 60);
      }
      const taskParams = curriculumParams(gameId, chapter, params);
      if (gameId === 'number-race' || gameId === 'bash-game' || gameId === 'pinecone-battle') {
        const field = gameId === 'number-race' ? 'target' : 'total';
        taskParams[field] = Number(taskParams[field] ?? 0) + stage;
      }
      if (gameId === 'hundred-chicken') {
        taskParams.total = Number(taskParams.total ?? 100) + stage * 3;
        taskParams.money = Number(taskParams.money ?? 100) + stage * Number(taskParams.chick3 ?? 1);
      }
      if (gameId === 'chicken-rabbit') {
        const species = Number(taskParams.species ?? 2);
        const counts = Array.from({ length: species }, (_, animal) => 2 + chapter * (animal + 1) + (animal === 0 ? stage : 0));
        taskParams.heads = counts.reduce((sum, count) => sum + count, 0);
        taskParams.legs = counts.reduce((sum, count, animal) => sum + count * (animal * 2 + 2), 0);
        taskParams.pairSums = counts.slice(0, -2).map((count, animal) => count + counts[animal + 1]).join(',');
      }
      return { name: `${chapterNames[chapter]} · ${stage + 1}`, params: { ...taskParams, stage, stageSeed: chapter * 5 + stage, puzzleIndex: chapter < 10 && (gameId === 'lighthouse' || gameId === 'bloxorz') ? chapter : params.puzzleIndex ?? chapter } };
    }),
  ]));

// The preschool on-ramp uses small addition facts. Later tiers use curated,
// solvable hands from the public 24-point solution archive. Its exact solver
// classifies fraction-required hands such as 3,3,8,8 as expert difficulty.
// References: corestandards.org/wp-content/uploads/2023/09/Math_Standards1.pdf
// (Kindergarten addition/subtraction within 10); education.ky.gov/.../Game_of_24_English.pdf
// (24 game recommended for grades 4–5); 24pointgame.com/dataset (exact hand tiers).
const math24RankParams: Array<Record<string, number | string | boolean>> = [
  { target: 3, cardCount: 2, maxNum: 2, cards: '1,2', questions: 1, timeLimit: 0 },
  { target: 24, cardCount: 3, maxNum: 12, cards: '2,3,4|1,4,6|1,3,8|2,2,6|1,2,12', questions: 5, timeLimit: 0 },
  { target: 24, cardCount: 4, maxNum: 9, cards: '1,2,3,4|1,2,4,6|2,3,4,6|2,2,4,6|3,3,4,6', questions: 5, timeLimit: 0 },
  { target: 24, cardCount: 4, maxNum: 9, cards: '5,6,7,8|3,5,5,7|3,4,7,8|4,5,5,7|5,6,7,9', questions: 5, timeLimit: 300 },
  { target: 24, cardCount: 4, maxNum: 9, cards: '1,1,6,9|1,2,7,7|2,4,5,5|2,4,7,7|2,5,7,8', questions: 5, timeLimit: 300 },
  { target: 24, cardCount: 4, maxNum: 13, cards: '2,4,11,12|1,5,8,13|1,6,11,13|2,3,8,13|3,5,7,13', questions: 5, timeLimit: 240 },
  { target: 24, cardCount: 4, maxNum: 13, cards: '1,1,4,10|1,1,6,12|1,1,7,10|1,2,9,11|1,3,9,10', questions: 5, timeLimit: 240 },
  { target: 24, cardCount: 4, maxNum: 13, cards: '1,4,6,10|1,4,7,11|1,5,11,11|1,6,11,13|1,7,13,13', questions: 5, timeLimit: 210 },
  { target: 24, cardCount: 4, maxNum: 13, cards: '2,3,8,13|2,4,7,12|2,4,11,12|3,5,7,13|5,7,10,11', questions: 5, timeLimit: 180 },
  { target: 24, cardCount: 4, maxNum: 13, cards: '6,8,10,11|1,2,7,12|1,2,8,10|1,3,8,10|1,5,5,12', questions: 5, timeLimit: 150 },
  { target: 24, cardCount: 4, maxNum: 13, cards: '1,3,4,6|1,4,5,6|1,5,5,5|1,6,6,8|1,8,12,12', questions: 5, timeLimit: 180 },
  { target: 24, cardCount: 4, maxNum: 13, cards: '2,2,11,11|2,2,13,13|2,3,5,12|2,4,10,10|2,5,5,10', questions: 5, timeLimit: 150 },
  { target: 24, cardCount: 4, maxNum: 13, cards: '2,7,7,10|3,3,7,7|3,3,8,8|4,4,7,7|5,7,7,11', questions: 5, timeLimit: 120 },
];

for (let chapter = 0; chapter < math24RankParams.length; chapter++) {
  const params = math24RankParams[chapter];
  for (let stage = 0; stage < 5; stage++) {
    const cards = String(params.cards ?? '').split('|');
    const rotatedCards = [...cards.slice(stage), ...cards.slice(0, stage)].join('|');
    const warmupPair = `${1 + stage},${2}`;
    levelConfigs.math24[chapter * 5 + stage] = { name: `${chapterNames[chapter]} · ${stage + 1}`, params: { ...params, ...(chapter === 0 ? { target: 3 + stage, maxNum: 5, cards: warmupPair } : { cards: rotatedCards }), stage, stageSeed: chapter * 5 + stage } };
  }
}
