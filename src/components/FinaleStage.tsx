import React, { useEffect, useState } from 'react';
import { CharacterConfig } from '../types';
import { PixelAvatar } from './PixelAvatar';

interface Props {
  p1: CharacterConfig;
  p2: CharacterConfig;
  won: boolean;
}

export const FinaleStage: React.FC<Props> = ({ p1, p2, won }) => {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 170);
    return () => clearInterval(id);
  }, []);

  const meetProgress = Math.min(1, tick / 10);
  const gapPx = won ? Math.max(4, Math.round(130 * (1 - meetProgress))) : 130;

  return (
    <div className={`finale-stage ${won ? 'win-bg' : 'lose-bg'}`}>
      <div style={{ marginBottom: 16 }}>
        {won ? (
          <div className="big-heart-win">
            ❤ VOCÊS GANHARAM! ❤
          </div>
        ) : (
          <div className="big-heart-lose">
            💔 VOCÊS PERDERAM... 💔
          </div>
        )}
      </div>

      <div className="couple-stage" style={{ gap: `${gapPx}px` }}>
        <div style={{ textAlign: 'center' }}>
          <PixelAvatar
            config={p1}
            mood={won ? 'win' : 'lose'}
            frame={tick}
            style={{ width: 128, height: 192 }}
          />
          <div style={{ color: '#ffd166', marginTop: 4 }}>{p1.name}</div>
        </div>

        {won && meetProgress >= 1 && (
          <div className="kiss-hearts">💕 💋 💕</div>
        )}

        <div style={{ textAlign: 'center' }}>
          <PixelAvatar
            config={p2}
            mood={won ? 'win' : 'lose'}
            frame={tick}
            style={{ width: 128, height: 192 }}
          />
          <div style={{ color: '#6ef3d6', marginTop: 4 }}>{p2.name}</div>
        </div>
      </div>
    </div>
  );
};