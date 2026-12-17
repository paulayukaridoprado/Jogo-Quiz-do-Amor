import React, { useEffect, useRef, useState } from 'react';
import { CharacterConfig, QuizQuestion } from './types';
import { DEFAULT_P1, DEFAULT_P2, DEFAULT_QUESTIONS } from './data/gameData';
import { PixelAvatar } from './components/PixelAvatar';
import { CharacterCreator } from './components/CharacterCreator';
import { FinaleStage } from './components/FinaleStage';

type Screen = 'home' | 'customizer' | 'editor' | 'pass' | 'quiz' | 'share' | 'result';
type Phase = 'p1_answer' | 'p2_answer' | 'p2_guess' | 'p1_guess';
type PhaseQuestionsMap = Record<Phase, QuizQuestion[]>;

const STORAGE_KEY = 'pixel_love_questions_v12';

const PIX_COPIA_E_COLA =
  '00020126400014br.gov.bcb.pix0111800594439010203Pix5204000053039865802BR5921PAULA_YUKARI_DO_PRADO6008CURITIBA62290525zOTFoQFSyRE8se21vWBru73TS6304FC84';

interface CompactCharPayload {
  g?: number;
  sk?: number;
  el?: number;
  er?: number;
  cec?: string;
  crec?: string;
  hs?: number;
  bs?: number;
  hc?: number;
  chc?: string;
  bts?: number;
  btc?: number;
  cbc?: string;
  ss?: number;
  sc?: number;
  ps?: number;
  sh?: number;
  ht?: number;
  gl?: number;
  bg?: number;
  pc?: number;
  gk?: string[];
}

interface CompactQuestionItem {
  t: string;
  o: string[];
}

interface ChallengePayload {
  v?: number;
  n1?: string;
  n2?: string;
  p1?: CharacterConfig;
  p2Name?: string;
  c1?: CompactCharPayload;
  q?: CompactQuestionItem[] | QuizQuestion[];
  qs?: QuizQuestion[];
  a1?: Array<number | string>;
}

interface DecodedChallenge {
  p1: CharacterConfig;
  p2Name: string;
  qs: QuizQuestion[];
  a1: string[];
}

function cloneQuestions(list: QuizQuestion[]): QuizQuestion[] {
  return list.map((q) => ({ ...q, options: [...q.options] }));
}

function createPhaseQuestionsMap(base: QuizQuestion[]): PhaseQuestionsMap {
  return {
    p1_answer: cloneQuestions(base),
    p2_answer: cloneQuestions(base),
    p2_guess: cloneQuestions(base),
    p1_guess: cloneQuestions(base)
  };
}

function shuffleOptions(options: string[]): string[] {
  const copy = [...options];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getPartnerGuessPhase(answerPhase: Phase): Phase | null {
  if (answerPhase === 'p1_answer') return 'p2_guess';
  if (answerPhase === 'p2_answer') return 'p1_guess';
  return null;
}

function PixelHeartIcon({ size = 44 }: { size?: number }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const map = [
      '..RRR...RRR..',
      '.RLLLR.RLRDR.',
      'RLLLLLRRDRDDR',
      'RLLLRRRRRDDRR',
      'RLLLLRRRRDDRR',
      '.RLLLRRRDDRR.',
      '..RLRRRDDRR..',
      '...RRRDDRR...',
      '....RDDRR....',
      '.....DRR.....',
      '......R......'
    ];

    const colors: Record<string, string> = {
      R: '#ff3b7f',
      L: '#ff9ec4',
      D: '#b81d56'
    };

    canvas.width = 13;
    canvas.height = 11;
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, 13, 11);

    for (let y = 0; y < map.length; y++) {
      for (let x = 0; x < map[y].length; x++) {
        const ch = map[y][x];
        const color = colors[ch];
        if (color) {
          ctx.fillStyle = color;
          ctx.fillRect(x, y, 1, 1);
        }
      }
    }
  }, []);

  return (
    <canvas
      ref={ref}
      className="center-heart-canvas"
      style={{ width: size, height: Math.round((size * 11) / 13) }}
    />
  );
}

function FallbackSupportQr({ size = 176 }: { size?: number }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const grid = 21;
    canvas.width = grid;
    canvas.height = grid;
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, grid, grid);

    const drawFinder = (ox: number, oy: number) => {
      for (let y = 0; y < 7; y++) {
        for (let x = 0; x < 7; x++) {
          const border = x === 0 || x === 6 || y === 0 || y === 6;
          const inner = x >= 2 && x <= 4 && y >= 2 && y <= 4;
          ctx.fillStyle = border || inner ? '#111111' : '#ffffff';
          ctx.fillRect(ox + x, oy + y, 1, 1);
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(14, 0);
    drawFinder(0, 14);

    for (let y = 0; y < grid; y++) {
      for (let x = 0; x < grid; x++) {
        const inTopLeft = x < 8 && y < 8;
        const inTopRight = x >= 13 && y < 8;
        const inBottomLeft = x < 8 && y >= 13;
        if (inTopLeft || inTopRight || inBottomLeft) continue;
        if ((x * 7 + y * 13 + (x ^ y)) % 3 === 0) {
          ctx.fillStyle = '#111111';
          ctx.fillRect(x, y, 1, 1);
        }
      }
    }
  }, []);

  return (
    <canvas
      ref={ref}
      style={{
        width: size,
        height: size,
        imageRendering: 'pixelated',
        background: '#ffffff',
        padding: 8,
        borderRadius: 10
      }}
    />
  );
}

function SupportQrBox() {
  const [imgFailed, setImgFailed] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyPix = async () => {
    try {
      await navigator.clipboard.writeText(PIX_COPIA_E_COLA);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="support-box">
      <p className="support-title">Apoie a criadora com qualquer valor!</p>
      {!imgFailed ? (
        <img
          src={`${import.meta.env.BASE_URL}pix-qr.png`}
          alt="QR Code Pix para apoiar Paula Yukari do Prado"
          className="pix-qr-img"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <FallbackSupportQr size={176} />
      )}

      <div style={{ marginTop: 12, textAlign: 'left' }}>
        <span className="control-label">PIX COPIA E COLA:</span>
        <textarea rows={3} readOnly value={PIX_COPIA_E_COLA} style={{ fontSize: 12 }} />
        <button
          type="button"
          className="btn btn-cyan btn-sm"
          style={{ width: '100%', marginTop: 8 }}
          onClick={handleCopyPix}
        >
          {copied ? 'PIX COPIADO!' : 'COPIAR PIX COPIA E COLA'}
        </button>
      </div>
    </div>
  );
}

function AmbientParticles() {
  const particles = [
    { type: 'heart', left: '6%', delay: '0s', dur: '11s', size: 16, op: 0.34 },
    { type: 'dot', left: '14%', delay: '2.5s', dur: '9s', size: 6, op: 0.45 },
    { type: 'heart', left: '24%', delay: '5s', dur: '13s', size: 20, op: 0.26 },
    { type: 'dot', left: '33%', delay: '1.2s', dur: '8.5s', size: 5, op: 0.4 },
    { type: 'heart', left: '45%', delay: '4s', dur: '12s', size: 18, op: 0.3 },
    { type: 'dot', left: '56%', delay: '6.2s', dur: '10s', size: 7, op: 0.38 },
    { type: 'heart', left: '67%', delay: '1.8s', dur: '11.5s', size: 22, op: 0.28 },
    { type: 'dot', left: '76%', delay: '3.7s', dur: '9.5s', size: 5, op: 0.45 },
    { type: 'heart', left: '85%', delay: '5.5s', dur: '12.5s', size: 16, op: 0.32 },
    { type: 'dot', left: '93%', delay: '2s', dur: '8s', size: 6, op: 0.4 }
  ];

  return (
    <div className="ambient-bg" aria-hidden="true">
      {particles.map((p, idx) => (
        <span
          key={idx}
          className={p.type === 'heart' ? 'bg-heart' : 'bg-particle'}
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            opacity: p.op,
            animationDelay: p.delay,
            animationDuration: p.dur
          }}
        >
          {p.type === 'heart' ? '♥' : ''}
        </span>
      ))}
    </div>
  );
}

function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.34V10.67H6.12V17.34H8.34ZM7.23 9.75C8.01 9.75 8.5 9.23 8.5 8.58C8.48 7.91 8.01 7.41 7.25 7.41C6.49 7.41 6 7.91 6 8.58C6 9.23 6.47 9.75 7.22 9.75H7.23ZM18 17.34V13.57C18 11.55 16.92 10.61 15.48 10.61C14.32 10.61 13.8 11.25 13.51 11.7V10.67H11.3C11.33 11.3 11.3 17.34 11.3 17.34H13.51V13.62C13.51 13.42 13.53 13.22 13.59 13.08C13.75 12.68 14.11 12.27 14.72 12.27C15.51 12.27 15.83 12.87 15.83 13.75V17.34H18Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7.8 2H16.2C19.4 2 22 4.6 22 7.8V16.2C22 19.4 19.4 22 16.2 22H7.8C4.6 22 2 19.4 2 16.2V7.8C2 4.6 4.6 2 7.8 2ZM16 3.8H8C5.68 3.8 3.8 5.68 3.8 8V16C3.8 18.32 5.68 20.2 8 20.2H16C18.32 20.2 20.2 18.32 20.2 16V8C20.2 5.68 18.32 3.8 16 3.8ZM12 7.2A4.8 4.8 0 1 1 7.2 12A4.8 4.8 0 0 1 12 7.2ZM12 9A3 3 0 1 0 15 12A3 3 0 0 0 12 9ZM17.35 5.65A1.15 1.15 0 1 1 16.2 6.8A1.15 1.15 0 0 1 17.35 5.65Z" />
    </svg>
  );
}

function encodeUtf8Base64Url(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeUtf8Base64Url(encoded: string): string {
  const pad = '='.repeat((4 - (encoded.length % 4)) % 4);
  const base64 = (encoded + pad).replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(base64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

function normalizeAnswer(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

function buildCompactChar(p1: CharacterConfig): CompactCharPayload {
  const p1Any = p1 as CharacterConfig & {
    customEyeColor?: string;
    customRightEyeColor?: string;
  };
  const out: CompactCharPayload = {};

  if (p1.gender === 'female') out.g = 1;
  if (p1.skin) out.sk = p1.skin;
  if (p1.eyeColor) out.el = p1.eyeColor;
  const rightEye = p1.rightEyeColor ?? p1.eyeColor;
  if (rightEye) out.er = rightEye;
  if (p1Any.customEyeColor) out.cec = p1Any.customEyeColor;
  if (p1Any.customRightEyeColor) out.crec = p1Any.customRightEyeColor;
  if (p1.hairStyle) out.hs = p1.hairStyle;
  if (p1.bangsStyle) out.bs = p1.bangsStyle;
  if (p1.hairColor) out.hc = p1.hairColor;
  if (p1.customHairColor) out.chc = p1.customHairColor;
  if (p1.beardStyle) out.bts = p1.beardStyle;
  const beardCol = p1.beardColor ?? p1.hairColor;
  if (beardCol) out.btc = beardCol;
  if (p1.customBeardColor) out.cbc = p1.customBeardColor;
  if (p1.shirtStyle) out.ss = p1.shirtStyle;
  if (p1.shirtColor) out.sc = p1.shirtColor;
  if (p1.pantsStyle) out.ps = p1.pantsStyle;
  if (p1.shoesStyle) out.sh = p1.shoesStyle;
  if (p1.hatStyle) out.ht = p1.hatStyle;
  if (p1.glassesStyle) out.gl = p1.glassesStyle;
  if (p1.bagStyle) out.bg = p1.bagStyle;
  if (p1.pcdStyle) out.pc = p1.pcdStyle;
  if (p1.geekItems && p1.geekItems.length > 0) out.gk = p1.geekItems;

  return out;
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [mode, setMode] = useState<'local' | 'remote_create' | 'remote_guess'>('local');
  const [editingPlayer, setEditingPlayer] = useState<1 | 2>(1);

  const [p1, setP1] = useState<CharacterConfig>(DEFAULT_P1);
  const [p2, setP2] = useState<CharacterConfig>(DEFAULT_P2);

  const [questions, setQuestions] = useState<QuizQuestion[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as QuizQuestion[]) : cloneQuestions(DEFAULT_QUESTIONS);
  });

  const [phaseQuestions, setPhaseQuestions] = useState<PhaseQuestionsMap>(() =>
    createPhaseQuestionsMap(questions)
  );

  const [newQText, setNewQText] = useState('');
  const [newQOpts, setNewQOpts] = useState(['', '', '', '']);

  const [phase, setPhase] = useState<Phase>('p1_answer');
  const [qIndex, setQIndex] = useState(0);
  const [p1Answers, setP1Answers] = useState<string[]>([]);
  const [p2Answers, setP2Answers] = useState<string[]>([]);
  const [p2GuessesOnP1, setP2GuessesOnP1] = useState<string[]>([]);
  const [p1GuessesOnP2, setP1GuessesOnP2] = useState<string[]>([]);
  const [importCode, setImportCode] = useState('');
  const [shareCode, setShareCode] = useState('');

  const [isEditingCurrentQ, setIsEditingCurrentQ] = useState(false);
  const [editQText, setEditQText] = useState('');
  const [editQOpts, setEditQOpts] = useState<string[]>([]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(questions));
  }, [questions]);

  const prepareAnswersForMatch = (baseQuestions: QuizQuestion[]) => {
    setPhaseQuestions(createPhaseQuestionsMap(baseQuestions));
    setP1Answers([]);
    setP2Answers([]);
    setP2GuessesOnP1([]);
    setP1GuessesOnP2([]);
    setShareCode('');
    setQIndex(0);
    setPhase('p1_answer');
    setIsEditingCurrentQ(false);
  };

  useEffect(() => {
    setIsEditingCurrentQ(false);
  }, [qIndex, phase, screen]);

  const activeQuestions = (phaseQuestions[phase] || questions).filter((q) => q.active);
  const currentQuestion = activeQuestions[qIndex];
  const isGuessPhase = phase === 'p2_guess' || phase === 'p1_guess';
  const canEditSelfAnswer = !isGuessPhase;

  const getPhaseList = (targetPhase: Phase): string[] => {
    if (targetPhase === 'p1_answer') return p1Answers;
    if (targetPhase === 'p2_answer') return p2Answers;
    if (targetPhase === 'p2_guess') return p2GuessesOnP1;
    return p1GuessesOnP2;
  };

  const setPhaseList = (targetPhase: Phase, list: string[]) => {
    if (targetPhase === 'p1_answer') setP1Answers(list);
    else if (targetPhase === 'p2_answer') setP2Answers(list);
    else if (targetPhase === 'p2_guess') setP2GuessesOnP1(list);
    else setP1GuessesOnP2(list);
  };

  const buildCompactPayload = (answersList: string[]): ChallengePayload => {
    const sourceQs = phaseQuestions.p1_answer.filter((q) => q.active);
    const compactQs: CompactQuestionItem[] = sourceQs.map((q) => ({
      t: q.text,
      o: q.options
    }));

    const compactAnswers: Array<number | string> = answersList.map((ans, idx) => {
      const optIdx = sourceQs[idx]?.options.findIndex(
        (opt) => normalizeAnswer(opt) === normalizeAnswer(ans)
      );
      return optIdx !== undefined && optIdx >= 0 ? optIdx : ans.trim();
    });

    return {
      v: 2,
      n1: p1.name,
      n2: p2.name,
      c1: buildCompactChar(p1),
      q: compactQs,
      a1: compactAnswers
    };
  };

  const encodeChallengeCode = (answersList: string[]): string => {
    const jsonStr = JSON.stringify(buildCompactPayload(answersList));
    return `PLQ1:${encodeUtf8Base64Url(jsonStr)}`;
  };

  const decodeChallengeCode = (rawInput: string): DecodedChallenge => {
    const trimmed = rawInput.trim();
    const jsonStr = trimmed.startsWith('PLQ1:')
      ? decodeUtf8Base64Url(trimmed.slice(5))
      : decodeUtf8Base64Url(trimmed);

    const data = JSON.parse(jsonStr) as ChallengePayload;

    if (data.c1) {
      const c = data.c1;
      const reconstructedP1 = {
        ...DEFAULT_P1,
        name: data.n1 || 'Parceiro(a)',
        gender: c.g === 1 ? 'female' : 'male',
        skin: c.sk ?? 0,
        eyeColor: c.el ?? 0,
        rightEyeColor: c.er ?? c.el ?? 0,
        customEyeColor: c.cec,
        customRightEyeColor: c.crec,
        hairStyle: c.hs ?? 0,
        bangsStyle: c.bs ?? 0,
        hairColor: c.hc ?? 0,
        customHairColor: c.chc,
        beardStyle: c.bts ?? 0,
        beardColor: c.btc ?? c.hc ?? 0,
        customBeardColor: c.cbc,
        shirtStyle: c.ss ?? 0,
        shirtColor: c.sc ?? 0,
        pantsStyle: c.ps ?? 0,
        shoesStyle: c.sh ?? 0,
        hatStyle: c.ht ?? 0,
        glassesStyle: c.gl ?? 0,
        bagStyle: c.bg ?? 0,
        pcdStyle: c.pc ?? 0,
        geekItems: c.gk ?? []
      } as CharacterConfig;

      const rawQs = Array.isArray(data.q) ? data.q : [];
      const reconstructedQs: QuizQuestion[] = rawQs.map((item, idx) => {
        if ('t' in item && 'o' in item) {
          return {
            id: `imp_${idx}`,
            cat: 'Desafio',
            type: 'choice',
            text: item.t,
            options: item.o,
            active: true
          };
        }
        return item;
      });

      const reconstructedA1: string[] = (data.a1 || []).map((ans, idx) => {
        if (typeof ans === 'number') {
          return reconstructedQs[idx]?.options[ans] ?? '';
        }
        return ans;
      });

      return {
        p1: reconstructedP1,
        p2Name: data.n2 || 'Meu Amor',
        qs: reconstructedQs,
        a1: reconstructedA1
      };
    }

    return {
      p1: data.p1 ?? DEFAULT_P1,
      p2Name: data.p2Name || 'Meu Amor',
      qs: data.qs || (data.q as QuizQuestion[]) || [],
      a1: (data.a1 as string[]) || []
    };
  };

  const handleConfirmCharacter = () => {
    if (mode === 'local') {
      if (editingPlayer === 1) {
        setEditingPlayer(2);
      } else {
        prepareAnswersForMatch(questions);
        setScreen('pass');
      }
    } else if (mode === 'remote_create') {
      prepareAnswersForMatch(questions);
      setScreen('quiz');
    } else if (mode === 'remote_guess') {
      setP2GuessesOnP1([]);
      setPhase('p2_guess');
      setQIndex(0);
      setScreen('quiz');
    }
  };

  const handleAnswer = (rawAnswer: string) => {
    const cleaned = rawAnswer.trim();
    if (!cleaned) return;

    const nextIdx = qIndex + 1;
    const currentList = getPhaseList(phase);
    const updatedList = [...currentList.slice(0, qIndex), cleaned, ...currentList.slice(qIndex + 1)];
    setPhaseList(phase, updatedList);

    if (nextIdx < activeQuestions.length) {
      setQIndex(nextIdx);
      return;
    }

    if (phase === 'p1_answer') {
      if (mode === 'remote_create') {
        const code = encodeChallengeCode(updatedList);
        setShareCode(code);
        setScreen('share');
        return;
      }
      setPhase('p2_answer');
      setQIndex(0);
      setScreen('pass');
    } else if (phase === 'p2_answer') {
      setPhase('p2_guess');
      setQIndex(0);
      setScreen('pass');
    } else if (phase === 'p2_guess') {
      if (mode === 'remote_guess') {
        setScreen('result');
        return;
      }
      setPhase('p1_guess');
      setQIndex(0);
      setScreen('pass');
    } else if (phase === 'p1_guess') {
      setScreen('result');
    }
  };

  const handleBackInQuiz = () => {
    if (qIndex > 0) {
      setQIndex(qIndex - 1);
      return;
    }

    if (phase === 'p1_answer') {
      setScreen('customizer');
    } else if (phase === 'p2_answer') {
      setPhase('p1_answer');
      setQIndex(Math.max(0, activeQuestions.length - 1));
    } else if (phase === 'p2_guess') {
      if (mode === 'remote_guess') {
        setScreen('customizer');
      } else {
        setPhase('p2_answer');
        setQIndex(Math.max(0, activeQuestions.length - 1));
      }
    } else if (phase === 'p1_guess') {
      setPhase('p2_guess');
      setQIndex(Math.max(0, activeQuestions.length - 1));
    }
  };

  const handleSaveCurrentQuestionAndOptions = () => {
    if (!currentQuestion || !canEditSelfAnswer || !editQText.trim()) return;
    const trimmedText = editQText.trim();
    const cleanedOpts = shuffleOptions(editQOpts.map((o) => o.trim()).filter(Boolean));
    if (cleanedOpts.length < 2) return;

    const partnerGuessPhase = getPartnerGuessPhase(phase);

    setQuestions((prev) =>
      prev.map((q) =>
        q.id === currentQuestion.id ? { ...q, text: trimmedText, options: [...cleanedOpts] } : q
      )
    );

    setPhaseQuestions((prev) => {
      const updateList = (list: QuizQuestion[]) =>
        list.map((q) =>
          q.id === currentQuestion.id ? { ...q, text: trimmedText, options: [...cleanedOpts] } : q
        );

      const nextMap: PhaseQuestionsMap = {
        ...prev,
        [phase]: updateList(prev[phase])
      };

      if (partnerGuessPhase) {
        nextMap[partnerGuessPhase] = updateList(prev[partnerGuessPhase]);
      }

      return nextMap;
    });

    setIsEditingCurrentQ(false);
  };

  const handleImportChallenge = () => {
    try {
      const data = decodeChallengeCode(importCode);
      setP1(data.p1);
      setP2({ ...p2, name: data.p2Name || 'Meu Amor' });
      setQuestions(data.qs);
      setPhaseQuestions(createPhaseQuestionsMap(data.qs));
      setP1Answers(data.a1);
      setMode('remote_guess');
      setEditingPlayer(2);
      setScreen('customizer');
    } catch {
      alert('Código inválido!');
    }
  };

  let hits = 0;
  let total = 0;
  activeQuestions.forEach((_, i) => {
    total++;
    if (
      p1Answers[i] !== undefined &&
      p2GuessesOnP1[i] !== undefined &&
      normalizeAnswer(p1Answers[i]) === normalizeAnswer(p2GuessesOnP1[i])
    ) {
      hits++;
    }
    if (mode === 'local') {
      total++;
      if (
        p2Answers[i] !== undefined &&
        p1GuessesOnP2[i] !== undefined &&
        normalizeAnswer(p2Answers[i]) === normalizeAnswer(p1GuessesOnP2[i])
      ) {
        hits++;
      }
    }
  });
  const pct = total > 0 ? Math.round((hits / total) * 100) : 0;
  const won = pct >= 60;

  return (
    <>
      <AmbientParticles />
      <div className="screen-border-frame" aria-hidden="true" />

      <div className="app-container">
        {screen === 'home' && (
          <div>
            <h1>PIXEL LOVE QUIZ</h1>
            <p className="subtitle">Customizem seus bonequinhos, respondam e descubram a sintonia do casal!</p>

            <div className="hero-preview">
              <div style={{ textAlign: 'center' }}>
                <PixelAvatar config={p1} style={{ width: 128, height: 192, border: '3px solid #ff7eb9', background: '#180d2b' }} />
                <div style={{ color: '#ffd166', marginTop: 6 }}>{p1.name}</div>
              </div>

              <PixelHeartIcon size={46} />

              <div style={{ textAlign: 'center' }}>
                <PixelAvatar config={p2} style={{ width: 128, height: 192, border: '3px solid #6ef3d6', background: '#180d2b' }} />
                <div style={{ color: '#6ef3d6', marginTop: 6 }}>{p2.name}</div>
              </div>
            </div>

            <div className="names-bar">
              <div>
                <label className="control-label">SEU NOME</label>
                <input type="text" value={p1.name} onChange={(e) => setP1({ ...p1, name: e.target.value })} />
              </div>
              <div>
                <label className="control-label">NOME DO(A) PARCEIRO(A)</label>
                <input type="text" value={p2.name} onChange={(e) => setP2({ ...p2, name: e.target.value })} />
              </div>
            </div>

            <div className="mode-grid">
              <div className="mode-card">
                <h3>1. Mesmo Dispositivo</h3>
                <p>Joguem juntos lado a lado! Um responde em segredo e passa para o outro adivinhar.</p>
                <button
                  className="btn"
                  onClick={() => {
                    prepareAnswersForMatch(questions);
                    setMode('local');
                    setEditingPlayer(1);
                    setScreen('customizer');
                  }}
                >
                  JOGAR JUNTOS
                </button>
              </div>
              <div className="mode-card">
                <h3>2. Relacionamento à Distância</h3>
                <p>Monte seu bonequinho, responda e envie um código secreto para seu amor!</p>
                <button
                  className="btn btn-cyan"
                  onClick={() => {
                    prepareAnswersForMatch(questions);
                    setMode('remote_create');
                    setEditingPlayer(1);
                    setScreen('customizer');
                  }}
                >
                  CRIAR DESAFIO
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
              <input
                type="text"
                style={{ flex: 1 }}
                placeholder="Cole o código recebido do seu amor..."
                value={importCode}
                onChange={(e) => setImportCode(e.target.value)}
              />
              <button className="btn btn-secondary btn-sm" onClick={handleImportChallenge}>ABRIR</button>
              <button className="btn btn-gold btn-sm" onClick={() => setScreen('editor')}>CUSTOMIZAR PERGUNTAS</button>
            </div>

            <footer className="creator-footer">
              <span>Criado por: Paula Yukari do Prado</span>
              <div className="social-links">
                <a
                  href="https://www.linkedin.com/in/paula-yukari-do-prado-24a6ba276/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn de Paula Yukari do Prado"
                  title="LinkedIn"
                >
                  <LinkedInIcon />
                </a>
                <a
                  href="https://www.instagram.com/paulinha_yuka/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram de Paula Yukari do Prado"
                  title="Instagram"
                >
                  <InstagramIcon />
                </a>
              </div>
            </footer>
          </div>
        )}

        {screen === 'customizer' && (
          <CharacterCreator
            title={`PERSONAGEM DE ${(editingPlayer === 1 ? p1.name : p2.name).toUpperCase()}`}
            config={editingPlayer === 1 ? p1 : p2}
            onChange={(updated) => (editingPlayer === 1 ? setP1(updated) : setP2(updated))}
            onNext={handleConfirmCharacter}
            onBack={() => setScreen('home')}
          />
        )}

        {screen === 'editor' && (
          <div>
            <div className="flex-between">
              <h2>CUSTOMIZAR PERGUNTAS E RESPOSTAS</h2>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    const fresh = cloneQuestions(DEFAULT_QUESTIONS);
                    setQuestions(fresh);
                    setPhaseQuestions(createPhaseQuestionsMap(fresh));
                    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
                  }}
                >
                  RESTAURAR 10 PADRÃO
                </button>
                <button className="btn btn-sm" onClick={() => setScreen('home')}>CONCLUÍDO</button>
              </div>
            </div>

            <div className="editor-form">
              <input
                type="text"
                placeholder="Nova pergunta..."
                value={newQText}
                onChange={(e) => setNewQText(e.target.value)}
              />
              <div className="form-grid">
                {newQOpts.map((opt, idx) => (
                  <input
                    key={idx}
                    type="text"
                    placeholder={`Opção ${idx + 1}`}
                    value={opt}
                    onChange={(e) => {
                      const copy = [...newQOpts];
                      copy[idx] = e.target.value;
                      setNewQOpts(copy);
                    }}
                  />
                ))}
              </div>
              <button
                className="btn btn-cyan btn-sm"
                style={{ marginTop: 10 }}
                onClick={() => {
                  const opts = newQOpts.filter(Boolean);
                  if (!newQText.trim() || opts.length < 2) return;
                  const newQuestion: QuizQuestion = {
                    id: `q_${Date.now()}`,
                    cat: 'Personalizada',
                    type: 'choice',
                    text: newQText.trim(),
                    options: opts,
                    active: true
                  };
                  const updated = [newQuestion, ...questions];
                  setQuestions(updated);
                  setPhaseQuestions(createPhaseQuestionsMap(updated));
                  setNewQText('');
                  setNewQOpts(['', '', '', '']);
                }}
              >
                ADICIONAR PERGUNTA
              </button>
            </div>

            <div className="editor-list">
              {questions.map((q) => (
                <div key={q.id} className="editor-item">
                  <div>
                    <strong>{q.text}</strong>
                    <div style={{ fontSize: 16, color: '#d3b8e8' }}>{q.options.join(' | ')}</div>
                  </div>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => {
                      const updated = questions.filter((item) => item.id !== q.id);
                      setQuestions(updated);
                      setPhaseQuestions(createPhaseQuestionsMap(updated));
                    }}
                  >
                    X
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {screen === 'pass' && (
          <div style={{ textAlign: 'center', padding: 20 }}>
            <h2>
              {phase === 'p1_answer' && `VEZ DE ${p1.name.toUpperCase()} RESPONDER`}
              {phase === 'p2_answer' && `VEZ DE ${p2.name.toUpperCase()} RESPONDER`}
              {phase === 'p2_guess' && `PALPITES DE ${p2.name.toUpperCase()}`}
              {phase === 'p1_guess' && `PALPITES DE ${p1.name.toUpperCase()}`}
            </h2>
            <PixelAvatar
              config={phase === 'p1_answer' || phase === 'p1_guess' ? p1 : p2}
              style={{ width: 144, height: 216, border: '3px solid #ff7eb9', background: '#180d2b' }}
            />
            <div className="center-actions">
              <button className="btn" onClick={() => setScreen('quiz')}>ESTOU PRONTO!</button>
            </div>
          </div>
        )}

        {screen === 'quiz' && currentQuestion && (
          <div>
            <div className="quiz-header">
              <button className="btn btn-secondary btn-sm" onClick={handleBackInQuiz}>
                VOLTAR
              </button>
              <span className="badge">
                {isGuessPhase ? 'ADIVINHANDO O PARCEIRO' : 'RESPONDENDO SOBRE SI'}
              </span>
              <span>{qIndex + 1} / {activeQuestions.length}</span>
            </div>

            <div className="question-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, flexWrap: 'wrap' }}>
                <p className="question-text" style={{ flex: 1 }}>{currentQuestion.text}</p>
                {canEditSelfAnswer && (
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      setEditQText(currentQuestion.text);
                      setEditQOpts([...currentQuestion.options]);
                      setIsEditingCurrentQ((prev) => !prev);
                    }}
                  >
                    {isEditingCurrentQ ? 'FECHAR' : 'EDITAR PERGUNTA E RESPOSTAS'}
                  </button>
                )}
              </div>

              {canEditSelfAnswer && isEditingCurrentQ && (
                <div style={{ marginTop: 10, marginBottom: 14, padding: 12, borderRadius: 10, background: 'rgba(20, 10, 38, 0.75)' }}>
                  <label className="control-label">PERGUNTA</label>
                  <input
                    type="text"
                    value={editQText}
                    onChange={(e) => setEditQText(e.target.value)}
                    placeholder="Digite o texto da pergunta..."
                  />

                  <label className="control-label" style={{ marginTop: 10 }}>OPÇÕES DE RESPOSTA</label>
                  <div className="form-grid">
                    {editQOpts.map((opt, idx) => (
                      <div key={idx} style={{ display: 'flex', gap: 6 }}>
                        <input
                          type="text"
                          value={opt}
                          onChange={(e) => {
                            const copy = [...editQOpts];
                            copy[idx] = e.target.value;
                            setEditQOpts(copy);
                          }}
                          placeholder={`Resposta ${idx + 1}`}
                        />
                        {editQOpts.length > 2 && (
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => setEditQOpts(editQOpts.filter((_, i) => i !== idx))}
                          >
                            X
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => setEditQOpts([...editQOpts, ''])}
                    >
                      + NOVA OPÇÃO
                    </button>
                    <button
                      type="button"
                      className="btn btn-cyan btn-sm"
                      onClick={handleSaveCurrentQuestionAndOptions}
                    >
                      SALVAR ALTERAÇÕES
                    </button>
                  </div>
                </div>
              )}

              <div className="options-grid">
                {currentQuestion.options.map((opt, idx) => (
                  <button key={`${opt}_${idx}`} className="option-btn" onClick={() => handleAnswer(opt)}>
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {screen === 'share' && (
          <div style={{ textAlign: 'center' }}>
            <h2>ENVIE ESTE CÓDIGO PARA {p2.name.toUpperCase()}</h2>
            <textarea rows={4} readOnly value={shareCode} />
            <div className="center-actions">
              <button className="btn btn-cyan" onClick={() => navigator.clipboard.writeText(shareCode)}>
                COPIAR CÓDIGO
              </button>
              <button className="btn btn-secondary" onClick={() => setScreen('home')}>MENU INICIAL</button>
            </div>
          </div>
        )}

        {screen === 'result' && (
          <div>
            <FinaleStage p1={p1} p2={p2} won={won} />
            <SupportQrBox />
            <div className="center-actions">
              <button
                className="btn"
                onClick={() => {
                  prepareAnswersForMatch(questions);
                  setScreen('home');
                }}
              >
                JOGAR NOVAMENTE
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}