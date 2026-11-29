import { Navigate, Link, useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { chapterNames, games, levelConfigs } from '@/data/games';
import { quickRules } from '@/data/programs';
import { useGameStore } from '@/store/gameStore';
import { GameClock } from '@/lib/gameClock';
import { GameClockContext } from '@/hooks/use-game-clock';
import { localDate } from '@/lib/progress';
import { ArrowLeft, Pause, BookOpen, X, Sparkles, Trophy, RotateCcw } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import SudokuGame from '@/games/SudokuGame';
import Math24Game from '@/games/Math24Game';
import MagicSquareGame from '@/games/MagicSquareGame';
import SlidingPuzzleGame from '@/games/SlidingPuzzleGame';
import MinesweeperGame from '@/games/MinesweeperGame';
import TicTacToeGame from '@/games/TicTacToeGame';
import GomokuGame from '@/games/GomokuGame';
import NimGame from '@/games/NimGame';
import HanoiGame from '@/games/HanoiGame';
import NumberBombGame from '@/games/NumberBombGame';
import BashGame from '@/games/BashGame';
import NumberRaceGame from '@/games/NumberRaceGame';
import TangramGame from '@/games/TangramGame';
import EinsteinGame from '@/games/EinsteinGame';
import RiverCrossingGame from '@/games/RiverCrossingGame';
import HundredChickenGame from '@/games/HundredChickenGame';
import ChickenRabbitGame from '@/games/ChickenRabbitGame';
import SunziGame from '@/games/SunziGame';
import KonigsbergGame from '@/games/KonigsbergGame';
import NumberPyramidGame from '@/games/NumberPyramidGame';
import LighthouseGame from '@/games/LighthouseGame';
import BloxorzGame from '@/games/BloxorzGame';
import PuzzlePackGame from '@/games/PuzzlePackGame';
import FoundationGame from '@/games/FoundationGame';
import RankedPuzzlePackGame from '@/games/RankedPuzzlePackGame';
import { canPlayLevel, isValidSkipChallenge } from '@/lib/access';
import type { CSSProperties } from 'react';

const confettiPieces = Array.from({ length: 52 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  delay: `${(i % 13) * 35}ms`,
  duration: `${1300 + (i % 7) * 110}ms`,
  drift: `${((i * 29) % 180) - 90}px`,
  color: ['#ff5f7e', '#ffb703', '#22c55e', '#38bdf8', '#a78bfa', '#fb7185'][i % 6],
}));
const fireworkBursts=Array.from({length:7},(_,i)=>({x:`${12+(i*31)%76}%`,y:`${17+(i*17)%55}%`,delay:`${i*210}ms`}));
const gameComponents: Record<string, React.FC<any>> = {
'bloxorz': BloxorzGame,
'lighthouse': LighthouseGame,
'sudoku': SudokuGame,
'math24': Math24Game,
'magic-square': MagicSquareGame,
'sliding-puzzle': SlidingPuzzleGame,
'minesweeper': MinesweeperGame,
'tic-tac-toe': TicTacToeGame,
'gomoku': GomokuGame,
'nim': NimGame,
'hanoi': HanoiGame,
'number-bomb': NumberBombGame,
'bash-game': BashGame,
'number-race': NumberRaceGame,
'tangram': TangramGame,
'einstein': EinsteinGame,
'river-crossing': RiverCrossingGame,
'hundred-chicken': HundredChickenGame,
'chicken-rabbit': ChickenRabbitGame,
'sunzi': SunziGame,
'konigsberg': KonigsbergGame,
'number-pyramid': NumberPyramidGame,
...Object.fromEntries(['water-pipes','shikaku','skyscraper','nonogram','killer-sudoku','kakuro','hashi','parking-lot','water-sort','sliding-maze','queens','water-jug','one-stroke','paradox-garden','escape-room','tango','lucky-draw','pinecone-battle','logic-fill','puzzle-challenge'].map(id => [id, PuzzlePackGame])),
};
export default function GameArena() {
  const { gameId = '', level: rawLevel = '' } = useParams();
  const [searchParams] = useSearchParams();
  const [attempt, setAttempt] = useState(0);
  const unlocked = useGameStore(s => s.gameProgress[gameId]?.unlockedThrough ?? 1);
  const token = useGameStore(s => s.userToken);
  const level = Number(rawLevel);
  const requestedSkipTo = Number(searchParams.get('skipTo'));
  const skipTo = isValidSkipChallenge(level, requestedSkipTo, levelConfigs[gameId]?.length ?? 0) && level > unlocked && requestedSkipTo > unlocked ? requestedSkipTo : undefined;
  if (!levelConfigs[gameId]) return <Navigate to="/games" replace/>;
  if (!canPlayLevel(level, levelConfigs[gameId].length, unlocked, token) && skipTo === undefined) return <Navigate to={`/program/${gameId}`} replace/>;
  return <GameSession key={`${gameId}:${level}:${attempt}`} gameId={gameId} level={level} skipTo={skipTo} onRestart={() => setAttempt(n => n + 1)}/>;
}
export function GameSession({ gameId, level, skipTo, onRestart }: { gameId: string; level: number; skipTo?: number; onRestart: () => void }) {
  const game = games.find(g => g.id === gameId)!;
  const config = levelConfigs[gameId][level - 1];
  const GameComponent = gameComponents[gameId];
  const ActiveGame = GameComponent === PuzzlePackGame ? RankedPuzzlePackGame : GameComponent;
  const [clock] = useState(() => new GameClock());
  const [session] = useState(() => crypto.randomUUID());
  const [elapsed, setElapsed] = useState(0);
  const elapsedRef = useRef(0);
  const settled = useRef(false);
  const live = useRef(true);
  const [panel, setPanel] = useState<'pause' | 'rules' | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [warmupComplete, setWarmupComplete] = useState(false);
  const [result, setResult] = useState<{ won: boolean; score: number; stars: number; xp: number; reason?: string } | null>(null);
  const [showHint, setShowHint] = useState(() => !useGameStore.getState().seenHints.includes(gameId));
  const dismissHint = useGameStore(s => s.dismissHint);
  const rewards = useGameStore(s => s.rewards);
  const navigate = useNavigate();
  const back = `/program/${gameId}`;
  const changePanel = useCallback((next: 'pause' | 'rules' | null) => { clock.setPaused(next !== null || settled.current); setPanel(next); }, [clock]);
  useEffect(() => { if (showHint) dismissHint(gameId); }, [dismissHint, gameId, showHint]);
  useLayoutEffect(() => {
    live.current = true;
    clock.activate();
    useGameStore.getState().startGame(session, gameId);
    return () => { live.current = false; clock.dispose(); };
  }, [clock, session, gameId]);
  useEffect(() => {
    const timer = clock.setInterval(() => { elapsedRef.current += 1; setElapsed(elapsedRef.current); }, 1000);
    return () => clock.clearInterval(timer);
  }, [clock]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape' && !settled.current) changePanel('pause'); };
    const visibility = () => { if (document.hidden && !settled.current) changePanel('pause'); };
    window.addEventListener('keydown', key);
    document.addEventListener('visibilitychange', visibility);
    return () => { window.removeEventListener('keydown', key); document.removeEventListener('visibilitychange', visibility); };
  }, [changePanel]);
  const onComplete = useCallback((score: number, stars: number) => {
    if (settled.current) return;
    settled.current = true; clock.setPaused(true);
    queueMicrotask(() => {
      if (!live.current) return;
      const xp = useGameStore.getState().completeLevel(session, gameId, level, score, elapsedRef.current, stars, skipTo);
      setResult({ won: true, score, stars, xp });
      // The game clock is paused on settlement, so its timers cannot reveal the result dialog.
      globalThis.setTimeout(() => { if (live.current) setShowResult(true); }, skipTo !== undefined || level % 5 === 0 ? 2700 : 500);
    });
  }, [clock, session, gameId, level, skipTo]);
  const onFail = useCallback((reason: string) => {
    if (settled.current) return;
    settled.current = true; clock.setPaused(true);
    queueMicrotask(() => {
      if (!live.current) return;
      useGameStore.getState().failLevel(session, gameId, level, skipTo);
      setResult({ won: false, score: 0, stars: 0, xp: 0, reason });
      globalThis.setTimeout(() => { if (live.current) setShowResult(true); }, 500);
    });
  }, [clock, session, gameId, level, skipTo]);
  const frozen = panel !== null || result !== null;
  return <div className="game-screen">
    {result?.won&&!showResult&&(skipTo !== undefined || level%5===0)&&createPortal(<div className="chapter-fireworks"><h2>{skipTo !== undefined ? `🎉 跳级成功！已开放${chapterNames[Math.ceil(skipTo / 5) - 1]}第 1 关` : `🎉 第 ${level/5} 小节通关！`}</h2>{fireworkBursts.flatMap((burst,b)=>Array.from({length:24},(_,i)=><span key={`${b}-${i}`} aria-hidden="true" style={{left:burst.x,top:burst.y,backgroundColor:['#ff477e','#ffb703','#00d4ff','#7c3aed','#3ae374','#ff7a18'][i%6],animationDelay:`${b*210+i*8}ms`,'--firework-angle':`${i*15}deg`,'--firework-distance':`${70+(i%4)*18}px`} as CSSProperties}/>))}</div>,document.body)}
    <header className="game-header"><Link className="icon-button" to={back} aria-label="返回关卡路径"><ArrowLeft size={22}/></Link><div className="game-title"><strong>{game.name}</strong><span>{skipTo !== undefined ? `跳级考核 · ${chapterNames[Math.ceil(skipTo / 5) - 1]}` : `第 ${level} 关 · ${config.name}`}</span></div><span className="game-time" aria-label="本局用时">{Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, '0')}</span><button className="icon-button" onClick={() => changePanel('rules')} aria-label="玩法"><BookOpen size={21}/></button><button className="icon-button" onClick={() => changePanel('pause')} aria-label="暂停"><Pause size={21}/></button></header>
    <div className="session-progress" aria-hidden="true"><span style={{ width: `${level / levelConfigs[gameId].length * 100}%` }}/></div>
    {showHint && <div className="first-hint"><BookOpen size={20}/><p>{quickRules[gameId]}</p><button className="icon-button" onClick={() => setShowHint(false)} aria-label="关闭玩法提示"><X size={18}/></button></div>}
    <main className={`game-content game-${gameId}`} inert={frozen} aria-hidden={frozen || undefined}>
      {level === 1 && !warmupComplete
        ? <FoundationGame gameId={gameId} level={level} isWarmup onContinue={() => setWarmupComplete(true)}/>
        : level <= 5 && level !== 1
          ? <FoundationGame gameId={gameId} level={level} onComplete={onComplete}/>
          : <GameClockContext.Provider value={clock}><ActiveGame gameId={gameId} level={level} config={config} onComplete={onComplete} onFail={onFail} elapsedTime={elapsed}/></GameClockContext.Provider>}
    </main>
    <Dialog open={panel !== null && result === null} onOpenChange={open => { if (!open) changePanel(null); }}>
      <DialogContent className="session-dialog"><DialogTitle>{panel === 'rules' ? '怎么玩' : '休息一下，也很好'}</DialogTitle><DialogDescription>{panel === 'rules' ? quickRules[gameId] : '棋盘和时间都在等你，准备好了就继续。'}</DialogDescription><button className="primary-button" onClick={() => changePanel(null)}>继续游戏</button><button className="secondary-button" onClick={onRestart}><RotateCcw size={18}/>重新开始</button><Link className="text-button" to={back}>回到关卡路径</Link></DialogContent>
    </Dialog>
    <Dialog open={result !== null && showResult}>
      <DialogContent className="session-dialog result-dialog" showCloseButton={false} onEscapeKeyDown={e => e.preventDefault()} onPointerDownOutside={e => e.preventDefault()}>
        {result?.won && showResult && <div className="celebration-confetti" aria-hidden="true">{confettiPieces.map((piece, i) => <span key={i} style={{ left: piece.left, animationDelay: piece.delay, animationDuration: piece.duration, backgroundColor: piece.color, '--confetti-drift': piece.drift } as CSSProperties}/>)}</div>}
        {result?.won && <div className="celebration-sparkles" aria-hidden="true"><span>✦</span><span>★</span><span>✧</span><span>✦</span><span>★</span><span>✧</span></div>}
        <div className="result-content">
          <span className={`result-symbol ${result?.won ? 'celebrate' : 'retry'}`}>{result?.won ? <Trophy size={42}/> : <RotateCcw size={42}/>}</span>
          <DialogTitle>{result?.won ? skipTo !== undefined ? '跳级成功！' : level%5===0?`第 ${level/5} 小节通关！`:'又一个小小胜利！' : '换个思路，再试一次'}</DialogTitle>
          <DialogDescription>{result?.won ? skipTo !== undefined ? `跳级考核通过，已开放${chapterNames[Math.ceil(skipTo / 5) - 1]}第 1 关。之后仍需逐关通关，已完成的关卡记录会保留。` : config.name : result?.reason}</DialogDescription>
          {result?.won && <><div className="earned-xp"><Sparkles/>+{result.xp} XP</div><p className="result-stars" aria-label={`${result.stars} 颗星`}>{Array.from({ length: 3 }, (_, i) => <span key={i} className={i < result.stars ? 'star-earned' : ''}>★</span>)}</p><p className="result-score">{result.score} 分 · 用时 {elapsed} 秒</p><p className="muted">今日完成 {Math.min(3, rewards.daily[localDate()]?.completed ?? 0)} / 3 局{rewards.daily[localDate()]?.bonusAwarded ? ' · 今日奖励已获得' : ''}</p><p className="muted">记录已保存，可在关卡路径的「我的关卡记录」中查看。</p></>}
        </div>
        <div className="result-actions">
          {result?.won && level < levelConfigs[gameId].length ? <button className="primary-button" onClick={() => navigate(`/program/${gameId}/play/${level + 1}`)}>下一关</button> : result?.won ? <Link className="primary-button" to={back}>完成旅程，回到路线</Link> : <button className="primary-button" onClick={onRestart}>再试一次</button>}
          <Link className="text-button" to={back}>回到关卡路径</Link>
        </div>
      </DialogContent>
    </Dialog>
  </div>;
}
