import { CharacterConfig } from '../types';
import {
  BAG_STYLES,
  BANGS_STYLES,
  BEARD_STYLES,
  CLOTH_PALETTES,
  EYE_PALETTES,
  GLASSES_STYLES,
  HAIR_PALETTES,
  HAIR_STYLES,
  HAT_STYLES,
  PANTS_STYLES,
  PCD_STYLES,
  SHIRT_STYLES,
  SHOES_STYLES,
  SKIN_PALETTES
} from '../data/gameData';

// Gera tons de luz e sombra automaticamente quando o jogador escolhe uma cor livre na roleta
function buildColorVariant(hex: string) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.substring(0, 2), 16) || 90;
  const g = parseInt(clean.substring(2, 4), 16) || 60;
  const b = parseInt(clean.substring(4, 6), 16) || 45;
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  const toHex = (rr: number, gg: number, bb: number) =>
    `#${clamp(rr).toString(16).padStart(2, '0')}${clamp(gg).toString(16).padStart(2, '0')}${clamp(bb).toString(16).padStart(2, '0')}`;

  return {
    base: toHex(r, g, b),
    light: toHex(r * 1.28 + 14, g * 1.28 + 14, b * 1.28 + 14),
    high: toHex(r * 1.45 + 28, g * 1.45 + 28, b * 1.45 + 28),
    shade: toHex(r * 0.65, g * 0.65, b * 0.65)
  };
}

const BODY_BASE_MAP: string[] = [
  '..........................', // 0
  '..........................', // 1
  '..........................', // 2
  '..........................', // 3
  '..........................', // 4
  '..........................', // 5
  '.........OOOOOOOO.........', // 6
  '.......OOSSSSSSSSOO.......', // 7
  '......OSSSSSSSSSSSSO......', // 8
  '.....OSSSSSSSSSSSSSSO.....', // 9
  '.....OSSSSSSSSSSSSSSO.....', // 10
  '.....OSSSSSSSSSSSSSSO.....', // 11
  '....OOSSSSSSSSSSSSSSOO....', // 12
  '....ODSSSSSSSSSSSSSSDO....', // 13
  '....OOSSSSSSSSSSSSSSOO....', // 14
  '.....OSSSSSSSSSSSSSSO.....', // 15
  '.....ODSSSSSSSSSSSSDO.....', // 16
  '......OODDDDDDDDDDOO......', // 17
  '........OOOOOOOOOO........', // 18
  '.........OODDDDOO.........', // 19
  '.......OOOSSSSSSOOO.......', // 20
  '......OSSOSSSSSSOSSO......', // 21
  '......OSSOSSSSSSOSSO......', // 22
  '......OSSOSSSSSSOSSO......', // 23
  '......OSSOSSSSSSOSSO......', // 24
  '......OSSOSSSSSSOSSO......', // 25
  '......ODDOSSSSSSODDO......', // 26
  '.......OOOWWWWWWO00.......', // 27
  '........OWWWWWWWWO........', // 28
  '........OOWWOOOWOO........', // 29
  '........OSSO..OSSO........', // 30
  '........OSSO..OSSO........', // 31
  '........OSSO..OSSO........', // 32
  '........ODDO..ODDO........', // 33
  '........OOOO..OOOO........', // 34
  '..........................', // 35
  '..........................', // 36
  '..........................', // 37
  '..........................', // 38
  '..........................', // 39
  '..........................', // 40
  '..........................'  // 41
];

export function renderPixelCharacter(
  canvas: HTMLCanvasElement,
  char: CharacterConfig,
  mood: 'normal' | 'win' | 'lose' = 'normal',
  frame = 0
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  if (canvas.width !== 26 || canvas.height !== 42) {
    canvas.width = 26;
    canvas.height = 42;
  }

  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, 26, 42);

  const cfgAny = char as any;
  const skin: any = SKIN_PALETTES[char.skin] || SKIN_PALETTES[0];
  const baseEyePal: any = EYE_PALETTES[char.eyeColor] || EYE_PALETTES[0];
  const rightEyePal: any = EYE_PALETTES[char.rightEyeColor ?? char.eyeColor] || baseEyePal;

  const leftBase = cfgAny.customEyeColor || baseEyePal?.base || '#000000';
  const leftEye = {
    base: leftBase,
    shine: leftBase === '#000000' ? '#848689' : (baseEyePal?.shine || '#ffffff')
  };

  const rightBase = cfgAny.customRightEyeColor ?? rightEyePal?.base ?? leftEye.base;
  const rightEye = {
    base: rightBase,
    shine: rightBase === '#000000' ? '#848689' : (rightEyePal?.shine || leftEye.shine)
  };

  const hair = HAIR_STYLES[char.hairStyle] || HAIR_STYLES[0];
  const bangs = BANGS_STYLES[char.bangsStyle || 0] || BANGS_STYLES[0];
  const beard = BEARD_STYLES[char.beardStyle || 0] || BEARD_STYLES[0];

  const baseHairPal = HAIR_PALETTES[char.hairColor] || HAIR_PALETTES[0];
  const hairCol = char.customHairColor ? buildColorVariant(char.customHairColor) : baseHairPal;

  const baseBeardPal = HAIR_PALETTES[char.beardColor ?? char.hairColor] || baseHairPal;
  const beardCol = char.customBeardColor ? buildColorVariant(char.customBeardColor) : baseBeardPal;

  const shirt = SHIRT_STYLES[char.shirtStyle] || SHIRT_STYLES[0];
  const shirtCol = CLOTH_PALETTES[char.shirtColor] || CLOTH_PALETTES[0];
  const pant: any = PANTS_STYLES[char.pantsStyle] || PANTS_STYLES[0];
  const shoe: any = SHOES_STYLES[char.shoesStyle] || SHOES_STYLES[0];
  const hat: any = HAT_STYLES[char.hatStyle] || HAT_STYLES[0];
  const glass = GLASSES_STYLES[char.glassesStyle] || GLASSES_STYLES[0];
  const bag: any = BAG_STYLES[char.bagStyle] || BAG_STYLES[0];
  const pcd = PCD_STYLES[char.pcdStyle || 0] || PCD_STYLES[0];
  const geeks = char.geekItems || [];

  const isFemale = char.gender === 'female';
  const isWheelchair = pcd.id === 'wheelchair';
  const OUT = '#3b2219';
  const bob = mood === 'win' && frame % 2 === 1 ? -1 : 0;

  const px = (x: number, y: number, col: string) => {
    if (x < 0 || x >= 26 || y + bob < 0 || y + bob >= 42) return;
    ctx.fillStyle = col;
    ctx.fillRect(x, y + bob, 1, 1);
  };

  const span = (x1: number, x2: number, y: number, col: string) => {
    for (let x = x1; x <= x2; x++) px(x, y, col);
  };

  // 0. Cadeira de rodas
  if (isWheelchair) {
    px(5, 16, '#181a24'); px(20, 16, '#181a24');
    span(6, 19, 17, '#181a24');
    for (let y = 18; y <= 26; y++) {
      span(6, 19, y, '#2b2f40');
      span(7, 18, y, '#474d66');
    }

    const drawRealWheel = (cx: number) => {
      span(cx - 1, cx + 1, 23, '#14161d');
      span(cx - 2, cx + 2, 24, '#14161d'); span(cx - 1, cx + 1, 24, '#cbd5e1');
      for (let y = 25; y <= 31; y++) {
        span(cx - 2, cx + 2, y, '#14161d');
        px(cx - 1, y, '#94a3b8'); px(cx + 1, y, '#94a3b8');
      }
      px(cx, 26, '#cbd5e1'); px(cx, 30, '#cbd5e1');
      span(cx - 1, cx + 1, 28, '#ffffff');
      span(cx - 2, cx + 2, 32, '#14161d'); span(cx - 1, cx + 1, 32, '#cbd5e1');
      span(cx - 1, cx + 1, 33, '#14161d');
    };
    drawRealWheel(3);
    drawRealWheel(22);
  }

  // 1. Cabelo
  if (hair.id === 'afro_round' || hair.id === 'afro_high') {
    const topY = hair.id === 'afro_high' ? 1 : 3;
    const maxR = hair.id === 'afro_high' ? 9.2 : 8.2;
    const centerY = hair.id === 'afro_high' ? 8 : 9;
    for (let y = topY; y <= 15; y++) {
      const dy = (y - centerY) * 0.95;
      const halfW = Math.round(Math.sqrt(Math.max(0, maxR * maxR - dy * dy)));
      if (halfW > 1) {
        span(13 - halfW, 12 + halfW, y, OUT);
        span(13 - halfW + 1, 12 + halfW - 1, y, hairCol.base);
        for (let x = 13 - halfW + 2; x <= 12 + halfW - 2; x++) {
          if ((x * 3 + y) % 3 === 0) px(x, y, hairCol.shade);
        }
      }
    }
  } else if (hair.id === 'afro_puffs') {
    for (let y = 2; y <= 8; y++) {
      const w = y === 2 || y === 8 ? 2 : 3;
      span(4 - w, 4 + w, y, OUT); span(4 - w + 1, 4 + w - 1, y, hairCol.base);
      span(21 - w, 21 + w, y, OUT); span(21 - w + 1, 21 + w - 1, y, hairCol.base);
      px(4, y, hairCol.shade);
      px(21, y, hairCol.shade);
    }
    span(6, 7, 7, '#ff4d94'); span(18, 19, 7, '#ff4d94');
  } else if (hair.id === 'box_braids' || hair.id === 'dreadlocks') {
    for (let y = 10; y <= 27; y++) {
      span(4, 21, y, OUT);
      for (let x = 5; x <= 20; x += 2) {
        px(x, y, y % 2 === 0 ? hairCol.base : hairCol.shade);
        if (x + 1 <= 20) px(x + 1, y, hair.id === 'dreadlocks' ? hairCol.shade : hairCol.light);
      }
    }
  } else if (hair.id === 'long_wavy' || hair.id === 'curly' || hair.id === 'long_straight' || hair.id === 'long_boy') {
    const maxY = hair.id === 'long_boy' ? 23 : hair.id === 'long_straight' ? 29 : 27;
    for (let y = 10; y <= maxY; y++) {
      const w = hair.id === 'long_straight' ? 7 : y < 23 ? 8 : y < 26 ? 7 : 6;
      span(13 - w, 12 + w, y, OUT);
      span(13 - w + 1, 12 + w - 1, y, hair.id === 'long_straight' ? hairCol.base : hairCol.shade);
      if (y % 4 === 0 && hair.id !== 'long_straight') span(13 - w + 2, 12 + w - 2, y, hairCol.base);
    }
    if (hair.id === 'curly') {
      px(4, 13, OUT); px(21, 13, OUT);
      px(4, 19, OUT); px(21, 19, OUT);
    }
  } else if (hair.id === 'braids') {
    for (let y = 15; y <= 26; y++) {
      span(4, 6, y, OUT);
      px(5, y, y % 2 === 0 ? hairCol.base : hairCol.light);
      span(19, 21, y, OUT);
      px(20, y, y % 2 === 0 ? hairCol.base : hairCol.light);
    }
    px(5, 24, '#ff4d94');
    px(20, 24, '#ff4d94');
  } else if (hair.id === 'side_braid') {
    for (let y = 14; y <= 27; y++) {
      span(18, 21, y, OUT);
      span(19, 20, y, y % 2 === 0 ? hairCol.base : hairCol.light);
    }
    span(19, 20, 25, '#ffd166');
  } else if (hair.id === 'pigtails') {
    for (let y = 9; y <= 24; y++) {
      const w = y > 20 ? 1 : 2;
      span(2, 2 + w, y, OUT);
      span(3, 2 + w - 1, y, hairCol.base);
      span(23 - w, 23, y, OUT);
      span(24 - w, 22, y, hairCol.base);
    }
    px(5, 9, '#ff4d94');
    px(20, 9, '#ff4d94');
  } else if (hair.id === 'bun' || hair.id === 'samurai_bun') {
    span(10, 15, 2, OUT);
    span(9, 16, 3, OUT); span(10, 15, 3, hairCol.base);
    span(9, 16, 4, OUT); span(10, 15, 4, hairCol.light);
    if (hair.id === 'samurai_bun') span(10, 15, 4, '#ffd166');
  } else if (hair.id === 'double_buns') {
    span(5, 8, 2, OUT); span(17, 20, 2, OUT);
    span(4, 9, 3, OUT); span(5, 8, 3, hairCol.base);
    span(16, 21, 3, OUT); span(17, 20, 3, hairCol.base);
    span(4, 9, 4, OUT); span(5, 8, 4, hairCol.light);
    span(16, 21, 4, OUT); span(17, 20, 4, hairCol.light);
    px(6, 5, '#ff4d94'); px(19, 5, '#ff4d94');
  } else if (hair.id === 'ponytail') {
    for (let y = 9; y <= 21; y++) {
      span(19, 22, y, OUT);
      span(20, 21, y, hairCol.base);
    }
    px(19, 9, '#ffd166');
  }

  // 2. Base do corpo 
  for (let y = 0; y < BODY_BASE_MAP.length; y++) {
    const row = BODY_BASE_MAP[y];
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      if (ch === '.') continue;
      if (ch === 'O' || ch === '0') px(x, y, OUT);
      else if (ch === 'S') px(x, y, skin.base);
      else if (ch === 'L') px(x, y, skin.light);
      else if (ch === 'D') px(x, y, skin.shade);
      else if (ch === 'W') px(x, y, '#f5eff2');
    }
  }

  if (skin.vitiligo) {
    span(14, 17, 11, skin.vitiligo);
    span(15, 18, 12, skin.vitiligo);
    span(15, 18, 13, skin.vitiligo);
    span(7, 9, 14, skin.vitiligo);
    px(7, 23, skin.vitiligo); px(6, 24, skin.vitiligo);
    px(18, 22, skin.vitiligo); px(19, 23, skin.vitiligo);
    px(9, 30, skin.vitiligo); px(10, 31, skin.vitiligo);
    px(15, 31, skin.vitiligo);
  }

  if (geeks.includes('elf_ears')) {
    span(3, 4, 12, OUT); px(4, 13, skin.base); px(3, 13, OUT);
    span(21, 22, 12, OUT); px(21, 13, skin.base); px(22, 13, OUT);
  }

  if (isFemale) {
    px(8, 24, skin.base); px(9, 24, OUT);
    px(17, 24, skin.base); px(16, 24, OUT);
  }

  // 2.5. Acessibilidade
  const hasBionicLeft = ['bionic_left', 'bionic_both', 'bionic_full'].includes(pcd.id);
  const hasBionicRight = ['bionic_right', 'bionic_both'].includes(pcd.id);
  const hasBionicLeg = ['bionic_leg', 'bionic_full'].includes(pcd.id) && !isWheelchair;

  if (hasBionicLeft) {
    for (let y = 21; y <= 26; y++) {
      span(6, 7, y, y % 2 === 0 ? '#7d859c' : '#b8c1d9');
    }
    px(6, 23, '#6ef3d6');
    px(7, 26, '#434857');
  }
  if (hasBionicRight) {
    for (let y = 21; y <= 26; y++) {
      span(18, 19, y, y % 2 === 0 ? '#7d859c' : '#b8c1d9');
    }
    px(19, 23, '#6ef3d6');
    px(18, 26, '#434857');
  }
  if (hasBionicLeg) {
    for (let y = 29; y <= 34; y++) {
      span(14, 17, y, OUT);
      span(15, 16, y, y % 2 === 0 ? '#9aa3bd' : '#53596b');
    }
    px(15, 31, '#6ef3d6');
    span(14, 17, 34, '#2b2e38');
  }
  if (pcd.id === 'hearing_aid') {
    px(4, 13, '#6ef3d6');
    px(21, 13, '#6ef3d6');
  }

  // 3. Rosto olhos e barba
  if (mood === 'win') {
    px(8, 14, OUT); px(9, 13, OUT); px(10, 14, OUT);
    px(15, 14, OUT); px(16, 13, OUT); px(17, 14, OUT);
    span(7, 8, 15, skin.blush);
    span(17, 18, 15, skin.blush);
    span(12, 13, 16, '#d94e67');
  } else {
    px(9, 12, leftEye.shine);
    px(9, 13, leftEye.base);
    px(9, 14, leftEye.base);

    px(16, 12, rightEye.shine);
    px(16, 13, rightEye.base);
    px(16, 14, rightEye.base);

    if (isFemale) {
      px(8, 12, OUT);
      px(17, 12, OUT);
    }

    span(7, 8, 15, skin.blush);
    span(17, 18, 15, skin.blush);

    if (mood === 'lose') {
      const ty = 15 + (frame % 3);
      px(8, ty, '#6ef3d6');
      px(17, ty, '#6ef3d6');
      span(12, 13, 16, skin.deep);
    } else {
      px(12, 16, skin.shade);
      px(13, 16, skin.shade);
    }
  }

  if (geeks.includes('harry_scar')) {
    px(15, 10, '#cf404e');
    px(14, 11, '#cf404e');
    px(15, 11, '#ff85a1');
  }

  const drawShortMustache = () => {
    span(11, 14, 15, beardCol.base);
    px(10, 16, beardCol.shade); px(15, 16, beardCol.shade);
  };
  const drawGoatee = () => {
    span(12, 13, 16, beardCol.base);
    span(11, 14, 17, beardCol.shade);
  };

  if (beard.id === 'stubble') {
    for (let x = 9; x <= 16; x += 2) px(x, 16, beardCol.shade);
    for (let x = 10; x <= 15; x += 2) px(x, 17, beardCol.shade);
  } else if (beard.id === 'short_mustache') {
    drawShortMustache();
  } else if (beard.id === 'goatee') {
    drawGoatee();
  } else if (beard.id === 'mustache_goatee') {
    drawShortMustache();
    drawGoatee();
  } else if (beard.id === 'short_beard') {
    span(8, 17, 16, beardCol.base);
    span(9, 16, 17, beardCol.base);
    span(10, 15, 18, beardCol.shade);
    span(12, 13, 16, skin.shade);
  } else if (beard.id === 'full_beard') {
    span(6, 7, 14, beardCol.base); span(18, 19, 14, beardCol.base);
    span(6, 19, 15, beardCol.base);
    span(7, 18, 16, beardCol.base);
    span(7, 18, 17, beardCol.base);
    span(8, 17, 18, beardCol.shade);
    span(10, 15, 19, beardCol.shade);
    span(12, 13, 16, skin.shade);
  }

  // 4. Calçados
  const drawDetailedShoe = (x1: number, x2: number, isLeft: boolean) => {
    if (hasBionicLeg && !isLeft) return;
    const toeX = isLeft ? x1 + 1 : x2 - 1;
    const heelX = isLeft ? x2 - 1 : x1 + 1;

    if (shoe.shape === 'high_heel') {
      span(x1, x2, 31, OUT); span(x1 + 1, x2 - 1, 31, skin.base);
      span(x1, x2, 32, OUT); px(heelX, 32, shoe.base); px(toeX, 32, shoe.detail);
      span(x1, x2, 33, OUT); span(x1 + 1, x2 - 1, 33, shoe.base);
      px(heelX, 34, shoe.sole); px(toeX, 34, shoe.sole);
    } else if (shoe.shape === 'ballet_flat') {
      px(toeX, 30, shoe.detail); px(heelX, 31, shoe.detail);
      span(x1, x2, 32, OUT); px(heelX, 32, skin.base); px(toeX, 32, shoe.base);
      span(x1, x2, 33, OUT); span(x1 + 1, x2 - 1, 33, shoe.base);
      span(x1, x2, 34, shoe.sole);
    } else if (shoe.shape === 'tall_boot') {
      for (let y = 29; y <= 33; y++) {
        span(x1, x2, y, OUT);
        span(x1 + 1, x2 - 1, y, shoe.base);
      }
      px(toeX, 30, shoe.detail);
      px(toeX, 32, shoe.detail);
      span(x1, x2, 34, shoe.sole);
    } else if (shoe.shape === 'fur_boot') {
      span(x1 - 1, x2 + 1, 30, OUT);
      span(x1, x2, 30, shoe.detail);
      for (let y = 31; y <= 33; y++) {
        span(x1, x2, y, OUT);
        span(x1 + 1, x2 - 1, y, shoe.base);
      }
      span(x1, x2, 34, shoe.sole);
    } else if (shoe.shape === 'high_top') {
      span(x1, x2, 30, OUT); span(x1 + 1, x2 - 1, 30, shoe.detail);
      span(x1, x2, 31, OUT); px(heelX, 31, shoe.base); px(toeX, 31, shoe.detail);
      span(x1, x2, 32, OUT); px(heelX, 32, shoe.base); px(toeX, 32, shoe.detail);
      span(x1, x2, 33, OUT); span(x1 + 1, x2 - 1, 33, shoe.detail);
      span(x1, x2, 34, shoe.sole);
    } else if (shoe.shape === 'oxford') {
      span(x1, x2, 31, OUT); span(x1 + 1, x2 - 1, 31, shoe.detail);
      span(x1, x2, 32, OUT); px(heelX, 32, shoe.base); px(toeX, 32, shoe.detail);
      span(x1, x2, 33, OUT); span(x1 + 1, x2 - 1, 33, shoe.base);
      span(x1, x2, 34, shoe.sole);
    } else if (shoe.shape === 'mary_jane') {
      span(x1, x2, 31, OUT); px(toeX, 31, skin.base); px(heelX, 31, shoe.detail);
      span(x1, x2, 32, OUT); span(x1 + 1, x2 - 1, 32, shoe.base);
      span(x1, x2, 33, OUT); span(x1 + 1, x2 - 1, 33, shoe.base);
      span(x1, x2, 34, shoe.sole);
    } else if (shoe.shape === 'flat_bow') {
      span(x1, x2, 31, OUT); px(toeX, 31, skin.base); px(heelX, 31, skin.base);
      span(x1, x2, 32, OUT); px(heelX, 32, shoe.base); px(toeX, 32, shoe.detail);
      span(x1, x2, 33, OUT); span(x1 + 1, x2 - 1, 33, shoe.base);
      span(x1, x2, 34, shoe.sole);
    } else if (shoe.shape === 'sandal') {
      span(x1, x2, 31, OUT); px(toeX, 31, shoe.detail); px(heelX, 31, skin.base);
      span(x1, x2, 32, OUT); px(heelX, 32, shoe.base); px(toeX, 32, skin.base);
      span(x1, x2, 33, OUT); span(x1 + 1, x2 - 1, 33, shoe.base);
      span(x1, x2, 34, shoe.sole);
    } else if (shoe.shape === 'slipper') {
      px(x1, 30, OUT); px(x2, 30, OUT);
      span(x1 - 1, x2 + 1, 31, OUT); px(x1, 31, shoe.detail); px(x2, 31, shoe.detail);
      span(x1 - 1, x2 + 1, 32, OUT); span(x1, x2, 32, shoe.base); px(toeX, 32, '#2b1b1e');
      span(x1 - 1, x2 + 1, 33, OUT); span(x1, x2, 33, shoe.detail);
      span(x1, x2, 34, shoe.sole);
    } else if (shoe.shape === 'stockings') {
      for (let y = 28; y <= 31; y++) {
        span(x1, x2, y, OUT); span(x1 + 1, x2 - 1, y, shoe.detail);
      }
      span(x1, x2, 32, OUT); span(x1 + 1, x2 - 1, 32, shoe.base);
      span(x1, x2, 33, OUT); span(x1 + 1, x2 - 1, 33, shoe.base);
      span(x1, x2, 34, shoe.sole);
    } else {
      span(x1, x2, 31, OUT); span(x1 + 1, x2 - 1, 31, shoe.detail);
      span(x1, x2, 32, OUT); px(heelX, 32, shoe.base); px(toeX, 32, shoe.detail);
      span(x1, x2, 33, OUT); span(x1 + 1, x2 - 1, 33, shoe.base);
      span(x1, x2, 34, shoe.sole);
    }
  };

  drawDetailedShoe(8, 11, true);
  drawDetailedShoe(14, 17, false);

  // 5. Roupas
  const isFullDress = [
    'dress', 'sailor', 'pinafore', 'gown_dress', 'bow_dress',
    'cottage_dress', 'peterpan_dress', 'princess_tiered', 'princess_royal'
  ].includes(shirt.id);

  if (!isFullDress) {
    if (pant.type === 'pants' || pant.type === 'cargo') {
      for (let y = 26; y <= 28; y++) {
        span(8, 17, y, OUT);
        span(9, 16, y, pant.base);
      }
      for (let y = 29; y <= 30; y++) {
        span(8, 11, y, OUT); span(9, 10, y, pant.base);
        if (!hasBionicLeg) {
          span(14, 17, y, OUT); span(15, 16, y, pant.shade);
        }
      }
      if (pant.type === 'cargo') {
        px(8, 29, pant.light); if (!hasBionicLeg) px(17, 29, pant.light);
      } else {
        px(9, 29, pant.light);
      }
    } else if (pant.type === 'wide') {
      span(8, 17, 26, OUT); span(9, 16, 26, pant.base);
      for (let y = 27; y <= 31; y++) {
        span(7, 11, y, OUT); span(8, 10, y, pant.base);
        if (!hasBionicLeg) {
          span(14, 18, y, OUT); span(15, 17, y, pant.shade);
        }
      }
    } else if (pant.type === 'shorts') {
      for (let y = 26; y <= 28; y++) {
        span(8, 17, y, OUT);
        span(9, 16, y, pant.base);
      }
      span(8, 11, 29, OUT);
      if (!hasBionicLeg) span(14, 17, 29, OUT);
    } else if (pant.type === 'long_skirt') {
      span(8, 17, 26, OUT); span(9, 16, 26, pant.base);
      for (let y = 27; y <= 31; y++) {
        span(7, 18, y, OUT);
        span(8, 17, y, y === 31 ? pant.shade : pant.base);
      }
      px(11, 29, pant.light); px(14, 29, pant.light);
      span(7, 18, 32, OUT);
    } else if (pant.type === 'ruffle_skirt') {
      span(8, 17, 26, OUT); span(9, 16, 26, pant.base);
      span(7, 18, 27, OUT); span(8, 17, 27, pant.base);
      span(6, 19, 28, OUT); span(7, 18, 28, pant.light);
      span(6, 19, 29, OUT); span(7, 18, 29, pant.shade);
      span(6, 19, 30, OUT);
    } else {
      span(8, 17, 26, OUT); span(9, 16, 26, pant.base);
      span(7, 18, 27, OUT); span(8, 17, 27, pant.base);
      span(7, 18, 28, OUT); span(8, 17, 28, pant.base);
      span(6, 19, 29, OUT); span(7, 18, 29, pant.shade);
      px(10, 28, pant.shade); px(13, 28, pant.shade); px(16, 28, pant.shade);
      span(6, 19, 30, OUT);
    }
  }

  // 6. Vestidos
  const drawSleeves = (isPuff: boolean) => {
    if (!hasBionicLeft) {
      span(6, 8, 20, OUT);
      span(6, 7, 21, isPuff ? shirtCol.light : shirtCol.base);
      span(6, 7, 22, shirtCol.base);
      if (!isPuff) span(6, 7, 23, shirtCol.base);
    }
    if (!hasBionicRight) {
      span(17, 19, 20, OUT);
      span(18, 19, 21, isPuff ? shirtCol.light : shirtCol.base);
      span(18, 19, 22, shirtCol.base);
      if (!isPuff) span(18, 19, 23, shirtCol.base);
    }
  };

  if (isFullDress) {
    for (let y = 20; y <= 25; y++) {
      span(8, 17, y, OUT);
      span(9, 16, y, shirtCol.base);
    }
    const isPrincess = shirt.id.startsWith('princess');
    if (shirt.id !== 'cottage_dress') {
      drawSleeves(isPrincess);
    }

    if (shirt.id === 'sailor') {
      span(11, 14, 20, '#ffffff');
      span(10, 15, 21, '#315996');
      span(12, 13, 22, '#ff4d94');
    } else if (shirt.id === 'pinafore') {
      span(11, 14, 20, '#ffffff');
      for (let y = 21; y <= 25; y++) span(11, 14, y, '#ffffff');
    } else if (shirt.id === 'peterpan_dress') {
      span(10, 15, 20, '#ffffff');
      px(11, 21, '#ffffff'); px(14, 21, '#ffffff');
      px(12, 23, '#ffd166'); px(13, 23, '#ffd166');
    } else if (shirt.id === 'bow_dress') {
      span(10, 15, 21, '#ff4d94');
      span(12, 13, 22, '#ffd166');
      px(11, 23, '#ff4d94'); px(14, 23, '#ff4d94');
    } else if (shirt.id === 'cottage_dress') {
      span(10, 15, 20, '#ffffff');
      for (let y = 22; y <= 24; y++) span(11, 14, y, shirtCol.light);
    } else if (isPrincess) {
      span(11, 14, 20, shirtCol.light);
      for (let y = 21; y <= 24; y++) span(11, 14, y, shirtCol.light);
      px(12, 22, '#ffd166'); px(13, 22, '#ffd166');
      span(10, 15, 25, '#ffd166');
    } else {
      span(11, 14, 20, '#ffffff');
      span(12, 13, 22, '#ff4d94');
    }

    if (isPrincess) {
      for (let y = 26; y <= 32; y++) {
        const w = y === 26 ? 6 : y === 27 ? 7 : 8;
        span(13 - w, 12 + w, y, OUT);
        let rowCol = shirtCol.base;
        if (shirt.id === 'princess_tiered' && (y === 28 || y === 30)) rowCol = shirtCol.light;
        if (shirt.id === 'princess_royal' && y === 32) rowCol = '#ffd166';
        if (y === 32 && shirt.id !== 'princess_royal') rowCol = '#ffffff';
        span(13 - w + 1, 12 + w - 1, y, rowCol);
      }
      for (let y = 27; y <= 31; y++) {
        span(11, 14, y, shirtCol.light);
      }
      span(5, 20, 33, OUT);
    } else {
      const skirtBottom = shirt.id === 'gown_dress' ? 32 : 30;
      for (let y = 26; y <= skirtBottom; y++) {
        const w = y < 28 ? 5 : 6;
        span(13 - w, 12 + w, y, OUT);
        span(13 - w + 1, 12 + w - 1, y, y === skirtBottom ? '#ffffff' : shirtCol.base);
      }
      span(6, 19, skirtBottom + 1, OUT);
    }
  } else if (shirt.id === 'coat') {
    for (let y = 20; y <= 29; y++) {
      span(7, 18, y, OUT);
      span(8, 17, y, y >= 28 ? shirtCol.shade : shirtCol.base);
    }
    drawSleeves(false);
    if (!hasBionicLeft) span(6, 7, 24, shirtCol.base);
    if (!hasBionicRight) span(18, 19, 24, shirtCol.base);
    span(11, 14, 20, shirtCol.light);
    px(12, 23, '#ffd166'); px(12, 26, '#ffd166');
    span(7, 18, 30, OUT);
  } else {
    const topEnd = shirt.id === 'cropped_jacket' ? 24 : 26;
    for (let y = 20; y <= topEnd; y++) {
      span(8, 17, y, OUT);
      span(9, 16, y, y >= topEnd - 1 ? shirtCol.shade : shirtCol.base);
    }
    if (shirt.id !== 'off_shoulder') {
      drawSleeves(false);
    } else {
      if (!hasBionicLeft) span(6, 7, 22, shirtCol.base);
      if (!hasBionicRight) span(18, 19, 22, shirtCol.base);
      span(10, 15, 20, skin.base);
    }

    if (shirt.id === 'collar') {
      span(11, 14, 20, shirtCol.light);
      px(12, 22, shirtCol.shade); px(12, 24, shirtCol.shade);
    } else if (shirt.id === 'jacket' || shirt.id === 'cropped_jacket') {
      for (let y = 20; y <= topEnd; y++) span(11, 14, y, '#ffffff');
      span(12, 13, 22, '#ff4d94');
    } else if (shirt.id === 'cardigan') {
      for (let y = 20; y <= 26; y++) span(11, 14, y, '#ffffff');
      span(11, 14, 21, '#cf404e');
    } else if (shirt.id === 'striped') {
      span(9, 16, 22, '#ffffff');
      span(9, 16, 24, '#ffffff');
    } else if (shirt.id === 'overalls') {
      for (let y = 23; y <= 26; y++) span(9, 16, y, '#4e73a3');
      for (let y = 20; y <= 22; y++) {
        px(10, y, '#4e73a3'); px(15, y, '#4e73a3');
      }
      px(10, 23, '#ffd166'); px(15, 23, '#ffd166');
    } else if (shirt.id === 'sweater') {
      span(10, 15, 19, shirtCol.light);
      span(9, 16, 22, shirtCol.light);
    } else if (shirt.id === 'hoodie') {
      span(10, 15, 19, shirtCol.shade);
      span(10, 15, 24, shirtCol.light);
      px(11, 21, '#ffffff'); px(14, 21, '#ffffff');
    } else if (shirt.id === 'vest_shirt') {
      span(11, 14, 20, '#ffffff');
      span(12, 13, 21, '#ffffff');
      px(12, 23, '#ffd166'); px(12, 25, '#ffd166');
    }
  }

  // 6.5. Hogwarts!!
  const scarfColors: Record<string, [string, string]> = {
    scarf_gryffindor: ['#9e1b24', '#f2b729'],
    scarf_slytherin: ['#1b5e36', '#c4cdd6'],
    scarf_ravenclaw: ['#1e3f7a', '#c98a4b'],
    scarf_hufflepuff: ['#e8b923', '#242229']
  };
  for (const gId of geeks) {
    if (scarfColors[gId]) {
      const [c1, c2] = scarfColors[gId];
      span(9, 16, 19, c1);
      px(11, 19, c2); px(14, 19, c2);
      span(14, 15, 20, c1);
      span(14, 15, 21, c2);
      span(14, 15, 22, c1);
      span(14, 15, 23, c2);
    }
  }

  // 7. Franjas
  const renderCustomBangs = () => {
    if (bangs.id === 'none') {
      span(5, 6, 10, hairCol.base); span(19, 20, 10, hairCol.base);
      span(5, 6, 11, hairCol.base); span(19, 20, 11, hairCol.base);
      span(5, 6, 12, hairCol.shade); span(19, 20, 12, hairCol.shade);
    } else if (bangs.id === 'straight') {
      span(5, 20, 10, hairCol.base);
      span(5, 20, 11, hairCol.shade);
      span(5, 6, 12, hairCol.base); span(19, 20, 12, hairCol.base);
      span(5, 6, 13, hairCol.shade); span(19, 20, 13, hairCol.shade);
    } else if (bangs.id === 'curtain') {
      span(5, 10, 10, hairCol.base); span(15, 20, 10, hairCol.base);
      span(5, 8, 11, hairCol.base); span(17, 20, 11, hairCol.base);
      span(5, 7, 12, hairCol.base); span(18, 20, 12, hairCol.base);
      span(5, 6, 13, hairCol.shade); span(19, 20, 13, hairCol.shade);
    } else if (bangs.id === 'side') {
      span(5, 16, 10, hairCol.base); span(19, 20, 10, hairCol.base);
      span(5, 12, 11, hairCol.base); span(19, 20, 11, hairCol.base);
      span(5, 8, 12, hairCol.shade); span(19, 20, 12, hairCol.shade);
    } else if (bangs.id === 'wispy') {
      span(5, 8, 10, hairCol.base); span(11, 14, 10, hairCol.base); span(17, 20, 10, hairCol.base);
      px(7, 11, hairCol.shade); px(12, 11, hairCol.shade); px(18, 11, hairCol.shade);
      span(5, 6, 12, hairCol.base); span(19, 20, 12, hairCol.base);
    } else {
      if (hair.id === 'undercut') {
        span(6, 19, 9, hairCol.base);
        span(7, 16, 10, hairCol.light);
      } else if (hair.id === 'messy_boy') {
        span(5, 20, 10, hairCol.base);
        px(7, 11, hairCol.base); px(10, 11, hairCol.base); px(13, 11, hairCol.base); px(17, 11, hairCol.base);
      } else {
        span(5, 9, 10, hairCol.base); span(16, 20, 10, hairCol.base);
        span(12, 13, 10, hairCol.base);
        span(5, 7, 11, hairCol.base); span(18, 20, 11, hairCol.base);
        px(9, 11, hairCol.shade); px(12, 11, hairCol.shade); px(16, 11, hairCol.shade);
        span(5, 6, 12, hairCol.base); span(19, 20, 12, hairCol.base);
        span(5, 6, 13, hairCol.shade); span(19, 20, 13, hairCol.shade);
      }
    }
  };

  if (hair.id === 'bald') {
    // Careca
  } else if (hair.id === 'buzzcut') {
    span(9, 16, 5, OUT);
    span(7, 18, 6, OUT); span(9, 16, 6, hairCol.shade);
    span(6, 19, 7, OUT); span(7, 18, 7, hairCol.base);
    span(5, 20, 8, OUT); span(6, 19, 8, hairCol.base);
    span(5, 7, 9, hairCol.shade); span(18, 20, 9, hairCol.shade);
  } else if (hair.id === 'afro_fade') {
    span(9, 16, 3, OUT);
    span(7, 18, 4, OUT); span(9, 16, 4, hairCol.base);
    span(6, 19, 5, OUT); span(7, 18, 5, hairCol.base);
    span(6, 19, 6, OUT); span(7, 18, 6, hairCol.base);
    span(6, 19, 7, OUT); span(7, 18, 7, hairCol.base);
    span(6, 19, 8, OUT); span(7, 18, 8, hairCol.shade);
    px(5, 9, hairCol.shade); px(20, 9, hairCol.shade);
  } else if (hair.id === 'afro_round' || hair.id === 'afro_high') {
    span(6, 19, 8, hairCol.base);
    span(5, 9, 9, hairCol.base); span(16, 20, 9, hairCol.base);
    span(5, 7, 10, hairCol.shade); span(18, 20, 10, hairCol.shade);
    px(8, 8, hairCol.shade); px(13, 8, hairCol.shade); px(17, 8, hairCol.shade);
  } else if (hair.id === 'nago_short' || hair.id === 'box_braids') {
    span(9, 16, 4, OUT);
    span(7, 18, 5, OUT); span(9, 16, 5, hairCol.base);
    span(6, 19, 6, OUT); span(7, 18, 6, hairCol.base);
    span(5, 20, 7, OUT); span(6, 19, 7, hairCol.base);
    span(5, 20, 8, OUT); span(6, 19, 8, hairCol.base);
    span(5, 20, 9, OUT); span(6, 19, 9, hairCol.base);
    for (let y = 5; y <= 9; y++) {
      for (const rx of [8, 11, 14, 17]) {
        px(rx, y, skin.shade);
      }
    }
    span(5, 6, 10, hairCol.base); span(19, 20, 10, hairCol.base);
    span(5, 6, 11, hairCol.shade); span(19, 20, 11, hairCol.shade);
  } else {
    span(9, 16, 4, OUT);
    span(7, 18, 5, OUT); span(9, 16, 5, hairCol.base);
    span(6, 19, 6, OUT); span(7, 18, 6, hairCol.base);
    span(5, 20, 7, OUT); span(6, 19, 7, hairCol.base);
    span(5, 20, 8, OUT); span(6, 19, 8, hairCol.base);
    span(5, 20, 9, OUT); span(6, 19, 9, hairCol.base);

    renderCustomBangs();
    px(5, 14, OUT); px(20, 14, OUT);

    if (hair.id === 'spiky') {
      px(8, 3, OUT); px(12, 3, OUT); px(17, 3, OUT);
      px(9, 4, hairCol.light); px(13, 4, hairCol.light);
      px(4, 9, OUT); px(21, 9, OUT);
    } else if (hair.id === 'pompadour') {
      span(9, 15, 2, OUT);
      span(8, 16, 3, OUT); span(9, 15, 3, hairCol.light);
      span(9, 15, 4, hairCol.high);
    } else if (hair.id === 'mohawk') {
      for (let y = 1; y <= 5; y++) {
        span(11, 14, y, OUT);
        span(12, 13, y, y % 2 === 0 ? hairCol.light : hairCol.base);
      }
      span(5, 6, 11, skin.shade); span(19, 20, 11, skin.shade);
    }
  }

  // 8. Óculos
  const effectiveGlass = geeks.includes('harry_scar') && glass.id === 'none' ? 'round' : glass.id;

  if (effectiveGlass === 'round') {
    span(7, 10, 12, OUT); span(15, 18, 12, OUT);
    span(7, 10, 14, OUT); span(15, 18, 14, OUT);
    px(7, 13, OUT); px(10, 13, OUT); span(11, 14, 13, OUT); px(15, 13, OUT); px(18, 13, OUT);
    span(8, 9, 13, '#c7e8ff'); span(16, 17, 13, '#c7e8ff');
  } else if (effectiveGlass === 'dark') {
    span(7, 10, 12, '#1a1721'); span(15, 18, 12, '#1a1721');
    span(7, 18, 13, '#1a1721');
    span(8, 9, 14, '#1a1721'); span(16, 17, 14, '#1a1721');
  } else if (effectiveGlass === 'heart') {
    px(7, 11, '#d93b6b'); px(10, 11, '#d93b6b');
    px(15, 11, '#d93b6b'); px(18, 11, '#d93b6b');
    span(7, 10, 12, '#d93b6b'); span(11, 14, 12, '#ffd166'); span(15, 18, 12, '#d93b6b');
    px(8, 12, '#ff9ec0'); px(16, 12, '#ff9ec0');
    span(8, 9, 13, '#d93b6b'); span(16, 17, 13, '#d93b6b');
    px(9, 14, '#d93b6b'); px(16, 14, '#d93b6b');
  } else if (effectiveGlass === 'star') {
    px(9, 11, '#ffd166'); px(16, 11, '#ffd166');
    span(7, 10, 12, '#ffd166'); span(11, 14, 12, '#ff9f1c'); span(15, 18, 12, '#ffd166');
    span(8, 9, 13, '#ff9f1c'); span(16, 17, 13, '#ff9f1c');
    px(9, 13, '#ffffff'); px(16, 13, '#ffffff');
    px(7, 14, '#ffd166'); px(10, 14, '#ffd166');
    px(15, 14, '#ffd166'); px(18, 14, '#ffd166');
  } else if (effectiveGlass === 'aviator') {
    span(7, 18, 11, '#ffd166');
    span(7, 10, 12, '#d49b35'); span(11, 14, 12, '#ffd166'); span(15, 18, 12, '#d49b35');
    span(8, 10, 13, '#734b32'); span(15, 17, 13, '#734b32');
    px(9, 14, '#734b32'); px(16, 14, '#734b32');
  } else if (effectiveGlass === 'cateye') {
    px(6, 11, '#8c2d52'); span(7, 10, 12, '#8c2d52');
    px(19, 11, '#8c2d52'); span(15, 18, 12, '#8c2d52');
    span(8, 17, 13, '#ffb3d1');
  } else if (effectiveGlass === 'square') {
    span(7, 10, 11, '#2b1b1e'); span(15, 18, 11, '#2b1b1e');
    px(7, 12, '#2b1b1e'); px(10, 12, '#2b1b1e'); span(11, 14, 12, '#2b1b1e'); px(15, 12, '#2b1b1e'); px(18, 12, '#2b1b1e');
    px(7, 13, '#2b1b1e'); px(10, 13, '#2b1b1e'); px(15, 13, '#2b1b1e'); px(18, 13, '#2b1b1e');
    span(7, 10, 14, '#2b1b1e'); span(15, 18, 14, '#2b1b1e');
  } else if (effectiveGlass === 'monocle') {
    span(15, 18, 11, '#ffd166');
    px(15, 12, '#ffd166'); px(18, 12, '#ffd166'); span(16, 17, 12, '#c7e8ff');
    span(15, 18, 13, '#ffd166');
    px(19, 14, '#ffd166'); px(19, 15, '#ffd166');
  } else if (effectiveGlass === 'visor') {
    span(6, 19, 12, '#2ab89c');
    span(7, 18, 13, '#6ef3d6');
    span(9, 13, 12, '#ffffff');
  }

  // 8.5. Naruto
  if (geeks.includes('naruto_bandana')) {
    span(5, 20, 8, '#1e3264');
    span(5, 20, 9, '#1e3264');
    span(9, 16, 8, '#cbd5e1');
    span(9, 16, 9, '#94a3b8');
    px(12, 8, '#2b2d38'); px(13, 9, '#2b2d38');
  }

  // 9. Chapéus
  if (hat.id === 'big_bow' || hat.id === 'pink_bow') {
    span(8, 10, 3, OUT); span(15, 17, 3, OUT);
    span(7, 11, 4, OUT); span(8, 10, 4, hat.base); px(9, 4, hat.light);
    span(14, 18, 4, OUT); span(15, 17, 4, hat.base); px(16, 4, hat.light);
    span(11, 14, 4, OUT); span(12, 13, 4, hat.detail);
    span(8, 17, 5, OUT); px(9, 5, hat.base); px(16, 5, hat.base); span(12, 13, 5, hat.light);
    px(9, 6, hat.detail); px(16, 6, hat.detail);
  } else if (hat.id === 'beret') {
    span(11, 13, 2, OUT);
    span(7, 18, 3, OUT); span(8, 17, 3, hat.light);
    span(6, 19, 4, OUT); span(7, 18, 4, hat.base);
    span(6, 19, 5, OUT); span(7, 18, 5, hat.base);
    span(7, 18, 6, OUT); span(8, 17, 6, hat.detail);
  } else if (hat.id === 'flowers') {
    span(6, 19, 6, '#3b6131');
    span(7, 18, 7, '#629455');
    span(7, 8, 5, '#ff4d94'); px(7, 6, '#ffd166');
    span(10, 11, 6, '#ffffff'); px(10, 7, '#ffd166');
    span(12, 13, 5, '#e62e53'); px(13, 6, '#ffd166');
    span(15, 16, 6, '#ffffff'); px(15, 7, '#ffd166');
    span(17, 18, 5, '#ff4d94'); px(18, 6, '#ffd166');
  } else if (hat.id === 'cap_blue' || hat.id === 'cap_red') {
    span(11, 14, 2, OUT);
    span(8, 17, 3, OUT); span(9, 16, 3, hat.light);
    span(7, 18, 4, OUT); span(8, 17, 4, hat.base); px(12, 4, hat.detail);
    span(7, 21, 5, OUT); span(8, 20, 5, hat.detail);
    span(8, 21, 6, OUT);
  } else if (hat.id === 'sunhat') {
    span(9, 16, 2, OUT);
    span(8, 17, 3, OUT); span(9, 16, 3, hat.base);
    span(8, 17, 4, OUT); span(9, 16, 4, hat.detail);
    span(4, 21, 5, OUT); span(5, 20, 5, hat.base);
    span(4, 21, 6, OUT);
  } else if (hat.id === 'beanie') {
    span(12, 13, 1, OUT); px(12, 2, hat.detail);
    span(9, 16, 3, OUT);
    span(8, 17, 4, OUT); span(9, 16, 4, hat.base);
    span(7, 18, 5, OUT); span(8, 17, 5, hat.detail);
  } else if (hat.id === 'tophat') {
    span(9, 16, 0, OUT);
    for (let y = 1; y <= 3; y++) {
      span(9, 16, y, OUT); span(10, 15, y, hat.base);
    }
    span(10, 15, 4, hat.detail);
    span(6, 19, 5, OUT); span(7, 18, 5, hat.base);
  } else if (hat.id === 'witch') {
    px(12, 0, OUT);
    span(11, 14, 1, OUT); span(12, 13, 1, hat.base);
    span(10, 15, 2, OUT); span(11, 14, 2, hat.base);
    span(9, 16, 3, OUT); span(10, 15, 3, hat.detail);
    span(4, 21, 4, OUT); span(5, 20, 4, hat.base);
    span(4, 21, 5, OUT);
  } else if (hat.id === 'bear') {
    span(6, 8, 2, OUT); span(17, 19, 2, OUT);
    span(6, 19, 3, OUT); span(7, 18, 3, hat.base);
    px(7, 3, hat.detail); px(18, 3, hat.detail);
    span(6, 19, 4, OUT); span(7, 18, 4, hat.base);
  } else if (hat.id === 'crown') {
    span(9, 16, 2, OUT);
    px(9, 3, hat.base); px(12, 3, hat.base); px(13, 3, hat.base); px(16, 3, hat.base);
    span(9, 16, 4, hat.base);
    px(12, 4, hat.detail);
  } else if (hat.id === 'bunny') {
    span(9, 10, 0, OUT); span(15, 16, 0, OUT);
    for (let y = 1; y <= 3; y++) {
      span(9, 10, y, OUT); px(9, y, hat.detail);
      span(15, 16, y, OUT); px(16, y, hat.detail);
    }
    span(8, 17, 4, hat.base);
  } else if (hat.id === 'cat') {
    span(8, 9, 2, OUT); span(16, 17, 2, OUT);
    span(7, 10, 3, OUT); px(8, 3, hat.detail);
    span(15, 18, 3, OUT); px(17, 3, hat.detail);
    span(8, 17, 4, hat.base);
  } else if (hat.id === 'headphones') {
    span(8, 17, 3, OUT);
    for (let y = 11; y <= 15; y++) {
      span(4, 5, y, hat.base);
      span(20, 21, y, hat.base);
    }
    px(4, 13, hat.detail); px(21, 13, hat.detail);
  }

  // 10. Acessórios de mão
  if (pcd.id === 'crutch') {
    span(19, 22, 22, '#8c94ab');
    for (let y = 23; y <= 34; y++) px(20, y, '#8c94ab');
    span(19, 21, 34, '#2b2d38');
  } else if (bag.id === 'cat_purse') {
    px(12, 21, bag.detail); px(14, 22, bag.detail); px(16, 23, bag.detail);
    px(18, 21, OUT); px(22, 21, OUT);
    px(18, 22, bag.base); px(22, 22, bag.base);
    span(17, 23, 23, OUT); span(18, 22, 23, bag.base);
    span(17, 23, 24, OUT); px(18, 24, '#ffffff'); px(19, 24, '#2b1b1e'); px(20, 24, bag.base); px(21, 24, '#2b1b1e'); px(22, 24, '#ffffff');
    span(17, 23, 25, OUT); span(18, 22, 25, bag.base); px(20, 25, bag.detail);
    span(18, 22, 26, OUT);
  } else if (bag.id === 'dog_purse') {
    px(12, 21, bag.detail); px(14, 22, bag.detail); px(16, 23, bag.detail);
    span(18, 22, 22, OUT);
    span(17, 23, 23, OUT); px(17, 23, bag.detail); span(18, 22, 23, bag.base); px(23, 23, bag.detail);
    span(17, 23, 24, OUT); px(17, 24, bag.detail); px(19, 24, '#2b1b1e'); px(20, 24, bag.base); px(21, 24, '#2b1b1e'); px(23, 24, bag.detail);
    span(18, 22, 25, OUT); span(19, 21, 25, '#ffe6cc'); px(20, 25, '#2b1b1e');
    span(18, 22, 26, OUT);
  } else if (bag.id === 'shoulder_bag') {
    px(12, 21, bag.detail); px(14, 22, bag.detail); px(16, 23, bag.detail);
    span(18, 22, 24, OUT); span(19, 21, 24, bag.base);
    span(18, 22, 25, OUT); span(19, 21, 25, bag.base); px(20, 25, bag.detail);
    span(18, 22, 26, OUT); span(19, 21, 26, bag.base);
    span(18, 22, 27, OUT);
  } else if (bag.id === 'bouquet') {
    px(18, 19, '#ff4d94'); px(20, 19, '#ffd166'); px(22, 19, '#ff85b3');
    span(17, 23, 20, '#e62e53'); px(19, 20, '#ffffff'); px(21, 20, '#a985e6');
    span(18, 22, 21, '#629455');
    span(19, 21, 22, '#ff4d94');
    span(19, 21, 23, '#3b6131');
    px(19, 24, '#4a9e48'); px(21, 24, '#3b6131');
  } else if (bag.id === 'teddy_bear') {
    px(18, 20, OUT); px(21, 20, OUT);
    span(18, 21, 21, OUT); span(19, 20, 21, bag.base);
    span(18, 21, 22, OUT); span(19, 20, 22, bag.detail);
    span(17, 22, 23, OUT); span(18, 21, 23, bag.base);
    span(18, 21, 24, OUT); span(19, 20, 24, bag.detail);
    span(18, 21, 25, OUT);
  } else if (bag.id === 'gamepad') {
    span(17, 22, 22, OUT);
    span(17, 22, 23, bag.base); px(18, 23, '#ffffff'); px(21, 23, '#6ef3d6');
    span(17, 22, 24, bag.base); px(21, 24, '#ff4d94');
    span(17, 18, 25, OUT); span(21, 22, 25, OUT);
  } else if (bag.id === 'rose') {
    span(19, 21, 20, OUT); span(19, 21, 21, bag.base); px(20, 21, '#ff85a1');
    span(19, 21, 22, OUT);
    px(20, 23, bag.detail); px(21, 23, bag.detail);
    px(20, 24, bag.detail); px(19, 25, bag.detail); px(19, 26, bag.detail);
  } else if (bag.id === 'floating_heart') {
    px(19, 19, bag.base); px(21, 19, bag.base);
    span(18, 22, 20, bag.base); px(19, 20, bag.detail);
    span(19, 21, 21, bag.base);
    px(20, 22, bag.base);
  } else if (bag.id === 'magic_wand') {
    px(20, 19, bag.base); span(19, 21, 20, bag.base); px(20, 21, bag.detail);
    for (let y = 22; y <= 26; y++) px(20, y, '#fff0f5');
  } else if (bag.id === 'boba_tea') {
    px(20, 21, '#ff4d94');
    span(19, 21, 22, bag.detail);
    span(19, 21, 23, bag.base);
    span(19, 21, 24, bag.base); px(20, 24, '#2b1b1e');
    span(19, 21, 25, OUT);
  }

  // 10.5. Shuriken
  if (geeks.includes('shuriken')) {
    px(5, 22, '#cbd5e1');
    span(4, 6, 23, '#94a3b8'); px(5, 23, '#1e2029');
    px(5, 24, '#cbd5e1');
  }
  if (geeks.includes('lightsaber')) {
    px(5, 13, '#6ef3d6');
    for (let y = 14; y <= 19; y++) {
      span(4, 6, y, '#29b89c');
      px(5, y, '#ffffff');
    }
    span(4, 6, 20, '#ffd166');
    span(4, 6, 21, '#94a3b8');
    span(4, 6, 22, '#3b3f4f');
    span(4, 6, 23, '#cbd5e1');
    span(4, 6, 24, '#1e2029');
  }

  // 11. Cadeira de rodas
  if (isWheelchair) {
    span(4, 7, 24, '#14161d');
    span(18, 21, 24, '#14161d');
    span(7, 18, 27, '#14161d');
    span(8, 17, 33, '#14161d');
    span(9, 16, 34, '#cbd5e1');
  }
}