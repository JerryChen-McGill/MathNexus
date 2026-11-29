import { useState } from 'react';
import { foundationTask } from '@/data/foundation';

export default function FoundationGame({ gameId, level, onComplete, onContinue, isWarmup = false }: { gameId: string; level: number; onComplete?: (score: number, stars: number) => void; onContinue?: () => void; isWarmup?: boolean }) {
  const task = foundationTask(gameId, level - 1);
  const [message, setMessage] = useState('');
  const [done, setDone] = useState(false);

  return (
    <section className={`curriculum-game ${gameId === 'lighthouse' ? 'lighthouse-foundation' : ''}`}>
      <p className="eyebrow">启蒙练习 · 慢慢观察</p>
      <h2>{task.prompt}</h2>
      {gameId === 'lighthouse'
        ? <div className="foundation-visual lighthouse-foundation-board" aria-label={task.visual}>
            <span className="foundation-lighthouse-cell">□</span>
            <span className="foundation-lighthouse-label">选择这格应该放什么</span>
          </div>
        : <div className="foundation-visual">{task.visual}</div>}
      <div className="curriculum-choices">
        {task.options.map(option => (
          <button
            key={option}
            disabled={done}
            onClick={() => {
              if (option === task.correct) {
                setDone(true);
                setMessage(isWarmup ? '答对了！热身完成，接下来开始真正的游戏。' : '答对了！这一关完成。');
              } else {
                setMessage(`还没选对，再试一次。${task.help}`);
              }
            }}
          >
            {option}
          </button>
        ))}
      </div>
      <p className="curriculum-status" role="status" aria-live="polite">{message || task.help}</p>
      {done && (isWarmup
        ? <button className="primary-button" onClick={onContinue}>开始游戏</button>
        : <button className="primary-button" onClick={() => onComplete?.(100, 3)}>完成这一关</button>)}
    </section>
  );
}
