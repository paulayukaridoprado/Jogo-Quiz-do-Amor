import React, { useEffect, useRef } from 'react';
import { CharacterConfig } from '../types';
import { renderPixelCharacter } from '../engine/spriteRenderer';

interface Props {
  config: CharacterConfig;
  width?: number;
  height?: number;
  mood?: 'normal' | 'win' | 'lose';
  frame?: number;
  style?: React.CSSProperties;
}

export const PixelAvatar: React.FC<Props> = ({
  config,
  width = 32,
  height = 48,
  mood = 'normal',
  frame = 0,
  style
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (canvasRef.current) {
      renderPixelCharacter(canvasRef.current, config, mood, frame);
    }
  }, [config, mood, frame]);

  return <canvas ref={canvasRef} width={width} height={height} style={style} />;
};