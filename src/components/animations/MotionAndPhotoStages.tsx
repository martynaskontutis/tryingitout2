import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, SlidersHorizontal, Sparkles } from 'lucide-react';
import { INSPIRATION_ASSETS } from '../../data/adobeProgrammes';

/* ============================================================================
   4. ADOBE AFTER EFFECTS — 3D Floating Frenzy Gallery & Keyframe Speed Graph
============================================================================ */
export const AfterEffectsStage: React.FC = () => {
  const [cameraYaw, setCameraYaw] = useState(0);
  const [easing, setEasing] = useState<'ease' | 'linear' | 'elastic'>('ease');
  const [whiteDof, setWhiteDof] = useState(true);

  const cards = [
    {
      id: 'left-far',
      src: INSPIRATION_ASSETS.punkCat,
      title: 'Flash Portrait',
      x: -230,
      z: -140,
      rotateY: 38,
      blur: whiteDof ? 4 : 0,
      w: 130,
      h: 175,
    },
    {
      id: 'left-mid',
      src: INSPIRATION_ASSETS.angelsSmoke,
      title: 'Chiaroscuro Smoke',
      x: -125,
      z: -35,
      rotateY: 22,
      blur: whiteDof ? 1.5 : 0,
      w: 165,
      h: 215,
    },
    {
      id: 'center-hero',
      src: INSPIRATION_ASSETS.frenzyGallery,
      title: 'Frenzy Spatial Reel',
      x: 0,
      z: 65,
      rotateY: 0,
      blur: 0,
      w: 235,
      h: 245,
    },
    {
      id: 'right-mid',
      src: INSPIRATION_ASSETS.punkCat,
      title: 'Chrome Study',
      x: 145,
      z: -45,
      rotateY: -24,
      blur: whiteDof ? 2 : 0,
      w: 155,
      h: 205,
    },
    {
      id: 'right-far',
      src: INSPIRATION_ASSETS.angelsSmoke,
      title: 'Mist Plate',
      x: 240,
      z: -155,
      rotateY: -40,
      blur: whiteDof ? 5 : 0,
      w: 130,
      h: 170,
    },
  ];

  const transitionEase: [number, number, number, number] =
    easing === 'linear'
      ? [0.5, 0.5, 0.5, 0.5]
      : easing === 'elastic'
        ? [0.22, 1.4, 0.36, 1]
        : [0.16, 1, 0.3, 1];

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="relative flex-1 min-h-[360px] flex flex-col justify-between overflow-hidden rounded-2xl bg-white border border-zinc-200/80">
        {/* Stark Parisian White Gallery Void with Heavy Lateral White Blurs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-24 bg-gradient-to-r from-white via-white/80 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-24 bg-gradient-to-l from-white via-white/80 to-transparent"
        />

        {/* Editorial Frenzy-inspired edge anchors */}
        <div className="relative z-20 flex items-center justify-between px-5 pt-4 text-xs font-medium text-zinc-900">
          <span>3D Camera · 35mm Lens</span>
          <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
            YAW {cameraYaw > 0 ? `+${cameraYaw}` : cameraYaw}° · {easing.toUpperCase()}
          </span>
        </div>

        {/* 3D Spatial Perspective Stage */}
        <div className="perspective-stage relative flex flex-1 items-center justify-center overflow-hidden">
          {/* Drifting White Depth-of-Field Fog Cloud */}
          {whiteDof && (
            <motion.div
              aria-hidden="true"
              animate={{ x: ['-12%', '12%', '-12%'], opacity: [0.65, 0.92, 0.65] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute z-10 h-44 w-96 rounded-full bg-white blur-[54px]"
            />
          )}

          <motion.div
            animate={{
              rotateY: [cameraYaw - 10, cameraYaw + 10, cameraYaw - 10],
            }}
            transition={{
              duration: easing === 'elastic' ? 5.5 : 7,
              repeat: Infinity,
              ease: transitionEase,
            }}
            className="preserve-3d relative flex items-center justify-center w-full h-64"
          >
            {cards.map((card, i) => (
              <motion.div
                key={card.id}
                animate={{
                  y: [i % 2 === 0 ? -7 : 7, i % 2 === 0 ? 7 : -7, i % 2 === 0 ? -7 : 7],
                }}
                transition={{
                  duration: 4.2 + i * 0.4,
                  repeat: Infinity,
                  ease: transitionEase,
                }}
                style={{
                  position: 'absolute',
                  width: card.w,
                  height: card.h,
                  transform: `translate3d(${card.x}px, 0px, ${card.z}px) rotateY(${card.rotateY}deg)`,
                  filter: `blur(${card.blur}px)`,
                }}
                className="overflow-hidden bg-zinc-100 shadow-[0_26px_50px_-18px_rgba(9,9,11,0.22)] border border-white/80"
              >
                <img
                  src={card.src}
                  alt={card.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                {whiteDof && card.z < 0 && (
                  <div className="pointer-events-none absolute inset-0 bg-white/30" />
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Keyframe & Easy-Ease Speed Graph Strip */}
        <div className="relative z-20 border-t border-zinc-200/80 bg-white/85 backdrop-blur-xl px-5 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-[11px] font-mono text-zinc-600">
              <span className="font-semibold text-indigo-700">Position / RotateY</span>
              <span className="text-zinc-400">·</span>
              <span>Speed Graph</span>
            </div>
            <svg viewBox="0 0 260 32" className="h-8 w-52 sm:w-64 overflow-visible">
              <line x1="0" y1="28" x2="260" y2="28" stroke="#E4E4E7" strokeWidth="1" />
              <path
                d={
                  easing === 'linear'
                    ? 'M 10 26 L 130 8 L 250 26'
                    : easing === 'elastic'
                      ? 'M 10 26 C 65 26, 85 -4, 130 6 C 175 16, 195 28, 250 26'
                      : 'M 10 26 C 85 26, 95 4, 130 4 C 165 4, 175 26, 250 26'
                }
                fill="none"
                stroke="#4F46E5"
                strokeWidth="2"
              />
              {/* Diamond Keyframes */}
              {[10, 130, 250].map((kx) => (
                <rect
                  key={kx}
                  x={kx - 4}
                  y={24}
                  width="8"
                  height="8"
                  transform={`rotate(45 ${kx} 28)`}
                  fill="#4F46E5"
                />
              ))}
              {/* Gliding Playhead */}
              <motion.line
                x1="10"
                y1="0"
                x2="10"
                y2="32"
                stroke="#09090B"
                strokeWidth="1.5"
                animate={{ x: [0, 240, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: transitionEase }}
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Live Tool Control Bar */}
      <div className="white-blur-panel flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-200/70 px-4 py-3">
        <label className="flex items-center gap-3 text-xs font-medium text-zinc-800">
          <span className="whitespace-nowrap">3D Camera Yaw</span>
          <input
            type="range"
            min={-30}
            max={30}
            value={cameraYaw}
            onChange={(e) => setCameraYaw(Number(e.target.value))}
            className="w-28 accent-zinc-950 cursor-pointer"
          />
          <span className="font-mono text-[11px] text-zinc-500 tabular-nums w-8">{cameraYaw}°</span>
        </label>

        <div className="flex items-center gap-1 rounded-lg bg-zinc-100/90 p-1">
          {([
            ['ease', 'Easy Ease (F9)'],
            ['linear', 'Linear'],
            ['elastic', 'Overshoot'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setEasing(id)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                easing === id
                  ? 'bg-white text-zinc-950 shadow-sm'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setWhiteDof((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            whiteDof
              ? 'border-zinc-950 bg-zinc-950 text-white'
              : 'border-zinc-300 bg-white text-zinc-800'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          White DOF Haze
        </button>
      </div>
    </div>
  );
};

/* ============================================================================
   5. ADOBE PREMIERE PRO — Multi-Track NLE Timeline & Dip-to-White Blur Cuts
============================================================================ */
export const PremiereStage: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [transitionStyle, setTransitionStyle] = useState<'white-blur' | 'hard-cut' | 'dissolve'>('white-blur');
  const [fastPace, setFastPace] = useState(false);
  const [progress, setProgress] = useState(0); // 0..100 across 3 clips

  const clips = [
    {
      id: 'clip-1',
      label: '01_FRENZY_GALLERY.MOV',
      src: INSPIRATION_ASSETS.frenzyGallery,
      start: 0,
      end: 34,
      color: 'bg-sky-100 border-sky-300 text-sky-900',
    },
    {
      id: 'clip-2',
      label: '02_ANGELS_SMOKE_PUSH.MOV',
      src: INSPIRATION_ASSETS.angelsSmoke,
      start: 34,
      end: 68,
      color: 'bg-indigo-100 border-indigo-300 text-indigo-900',
    },
    {
      id: 'clip-3',
      label: '03_PUNK_CAT_FLASH.MOV',
      src: INSPIRATION_ASSETS.punkCat,
      start: 68,
      end: 100,
      color: 'bg-purple-100 border-purple-300 text-purple-900',
    },
  ];

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setProgress((prev) => (prev + (fastPace ? 1.5 : 0.8)) % 100);
    }, 50);
    return () => window.clearInterval(interval);
  }, [isPlaying, fastPace]);

  const activeClipIndex = progress < 34 ? 0 : progress < 68 ? 1 : 2;
  const activeClip = clips[activeClipIndex];

  // Detect proximity to a cut boundary (34 or 68 or 0/100) for Dip-to-White Blur flash
  const distToCut = Math.min(
    Math.abs(progress - 34),
    Math.abs(progress - 68),
    progress,
    100 - progress
  );
  const whiteBlurFlash =
    transitionStyle === 'white-blur' && distToCut < 5
      ? Math.max(0, 1 - distToCut / 5)
      : 0;

  const totalSeconds = (progress / 100) * 12;
  const secs = Math.floor(totalSeconds);
  const frames = Math.floor((totalSeconds - secs) * 24);
  const timecode = `00:00:${String(secs).padStart(2, '0')}:${String(frames).padStart(2, '0')}`;

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="flex flex-1 min-h-[360px] flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-white">
        {/* Program Monitor */}
        <div className="relative flex-1 min-h-[225px] overflow-hidden bg-zinc-950">
          <img
            src={activeClip.src}
            alt={activeClip.label}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-300"
            style={{
              transform: `scale(${1 + (progress % 34) * 0.0025})`,
              filter:
                transitionStyle === 'white-blur'
                  ? `blur(${Math.round(whiteBlurFlash * 22)}px) brightness(${1 + whiteBlurFlash * 0.7})`
                  : transitionStyle === 'dissolve' && distToCut < 4
                    ? 'opacity(0.65)'
                    : 'none',
            }}
          />

          {/* White Blur Dip Transition Flash */}
          {whiteBlurFlash > 0 && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-white"
              style={{ opacity: whiteBlurFlash * 0.88 }}
            />
          )}

          {/* Subtle Editorial Monitor HUD */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono">
            <span className="rounded bg-white/85 backdrop-blur-md px-2 py-0.5 text-zinc-900">
              {activeClip.label}
            </span>
            <span className="rounded bg-zinc-950/75 backdrop-blur-md px-2 py-0.5 text-white tabular-nums">
              {timecode}
            </span>
          </div>
        </div>

        {/* Multi-Track Interactive Timeline */}
        <div className="relative bg-zinc-50/90 p-3.5 border-t border-zinc-200 select-none">
          <div className="relative flex flex-col gap-1.5">
            {/* V2 White Blur FX Track */}
            <div className="flex items-center gap-2">
              <span className="w-7 font-mono text-[10px] font-semibold text-zinc-500">V2</span>
              <div className="relative h-5 flex-1 rounded bg-white border border-zinc-200/80 overflow-hidden">
                {transitionStyle === 'white-blur' && (
                  <>
                    <div
                      className="absolute top-0.5 bottom-0.5 rounded-sm bg-zinc-900/10 border border-zinc-300 text-[9px] font-mono text-zinc-700 flex items-center justify-center"
                      style={{ left: '30%', width: '8%' }}
                    >
                      BLUR
                    </div>
                    <div
                      className="absolute top-0.5 bottom-0.5 rounded-sm bg-zinc-900/10 border border-zinc-300 text-[9px] font-mono text-zinc-700 flex items-center justify-center"
                      style={{ left: '64%', width: '8%' }}
                    >
                      BLUR
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* V1 Video Clips Track (Clickable to scrub directly) */}
            <div className="flex items-center gap-2">
              <span className="w-7 font-mono text-[10px] font-semibold text-zinc-500">V1</span>
              <div className="relative flex h-8 flex-1 gap-1">
                {clips.map((clip, i) => (
                  <button
                    key={clip.id}
                    type="button"
                    onClick={() => setProgress(clip.start + 6)}
                    className={`flex-1 truncate rounded border px-2 text-left font-mono text-[10px] font-medium transition-all cursor-pointer ${
                      clip.color
                    } ${activeClipIndex === i ? 'ring-1 ring-zinc-950' : 'opacity-80 hover:opacity-100'}`}
                  >
                    {clip.label}
                  </button>
                ))}
              </div>
            </div>

            {/* A1 Audio Beat Waveform */}
            <div className="flex items-center gap-2">
              <span className="w-7 font-mono text-[10px] font-semibold text-zinc-500">A1</span>
              <div className="flex h-6 flex-1 items-center gap-[3px] rounded bg-emerald-50/70 border border-emerald-200/80 px-2 overflow-hidden">
                {Array.from({ length: 48 }).map((_, idx) => {
                  const h = 25 + ((idx * 17) % 70);
                  return (
                    <span
                      key={idx}
                      className="flex-1 rounded-full bg-emerald-500/75"
                      style={{ height: `${h}%` }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Gliding Blue Playhead */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 left-9 right-0"
            >
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-sky-600"
                style={{ left: `${progress}%` }}
              >
                <span className="absolute -top-1 -left-1.5 h-2.5 w-3.5 rounded-t-sm bg-sky-600" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Tool Control Bar */}
      <div className="white-blur-panel flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-200/70 px-4 py-3">
        <button
          type="button"
          onClick={() => setIsPlaying((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-950 bg-zinc-950 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {isPlaying ? 'Pause Cut' : 'Play Cut'}
        </button>

        <div className="flex items-center gap-1 rounded-lg bg-zinc-100/90 p-1">
          {([
            ['white-blur', 'White Blur Dip'],
            ['hard-cut', 'Hard Cut'],
            ['dissolve', 'Dissolve'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTransitionStyle(id)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                transitionStyle === id
                  ? 'bg-white text-zinc-950 shadow-sm'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setFastPace((v) => !v)}
          className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            fastPace
              ? 'border-zinc-950 bg-white text-zinc-950'
              : 'border-zinc-300 bg-white/60 text-zinc-600 hover:text-zinc-950'
          }`}
        >
          {fastPace ? 'Pace: Rapid 1.8x' : 'Pace: Editorial 1.0x'}
        </button>
      </div>
    </div>
  );
};

/* ============================================================================
   6. ADOBE LIGHTROOM — RAW Tone Curves, Milky White Bloom & Before/After
============================================================================ */
type GradePresetId = 'white-haze' | 'chiaroscuro' | 'y2k-flash' | 'warm-film';

const GRADE_PRESETS: Record<
  GradePresetId,
  {
    label: string;
    filter: string;
    curvePath: string;
    exposure: string;
    blacks: string;
    bloomDefault: number;
  }
> = {
  'white-haze': {
    label: 'White Haze',
    filter: 'brightness(1.12) contrast(0.92) saturate(0.84)',
    curvePath: 'M 4 56 C 28 42, 62 18, 116 6',
    exposure: '+0.65 EV',
    blacks: '+24',
    bloomDefault: 68,
  },
  chiaroscuro: {
    label: 'Chiaroscuro',
    filter: 'grayscale(1) contrast(1.42) brightness(0.95)',
    curvePath: 'M 4 60 C 42 58, 72 8, 116 4',
    exposure: '-0.15 EV',
    blacks: '-32',
    bloomDefault: 32,
  },
  'y2k-flash': {
    label: 'Y2K Flash',
    filter: 'contrast(1.24) saturate(1.28) brightness(1.06)',
    curvePath: 'M 4 58 C 36 52, 82 14, 116 4',
    exposure: '+0.30 EV',
    blacks: '-10',
    bloomDefault: 20,
  },
  'warm-film': {
    label: 'Warm Film',
    filter: 'sepia(0.24) contrast(1.08) brightness(1.05) saturate(1.1)',
    curvePath: 'M 4 52 C 40 44, 78 22, 116 10',
    exposure: '+0.20 EV',
    blacks: '+12',
    bloomDefault: 48,
  },
};

export const LightroomStage: React.FC = () => {
  const [preset, setPreset] = useState<GradePresetId>('white-haze');
  const [whiteBloom, setWhiteBloom] = useState(68);
  const [splitPos, setSplitPos] = useState(56);

  const current = GRADE_PRESETS[preset];

  const handlePresetChange = (id: GradePresetId) => {
    setPreset(id);
    setWhiteBloom(GRADE_PRESETS[id].bloomDefault);
  };

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="relative flex-1 min-h-[360px] overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-950">
        {/* Graded After Image (Full Background) */}
        <div className="absolute inset-0">
          <img
            src={INSPIRATION_ASSETS.punkCat}
            alt="Color graded flash portrait"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center transition-all duration-300"
            style={{ filter: current.filter }}
          />
          {/* Milky White Bloom / Orton Halation Layer */}
          <img
            src={INSPIRATION_ASSETS.punkCat}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center mix-blend-screen transition-all duration-300"
            style={{
              filter: `blur(${Math.round(8 + whiteBloom * 0.25)}px) brightness(1.3)`,
              opacity: whiteBloom / 135,
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-white transition-opacity duration-300"
            style={{ opacity: whiteBloom / 420 }}
          />
        </div>

        {/* Unedited RAW Before Image (Clipped to Left Split) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - splitPos}% 0 0)` }}
        >
          <img
            src={INSPIRATION_ASSETS.punkCat}
            alt="Original unedited RAW portrait"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center saturate-[0.75] contrast-[0.92] brightness-[0.94]"
          />
        </div>

        {/* Split Divider Line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white shadow-[0_0_16px_rgba(255,255,255,0.95)]"
          style={{ left: `${splitPos}%` }}
        >
          <span className="absolute top-1/2 -left-3.5 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full bg-white text-zinc-950 shadow-md">
            <SlidersHorizontal className="h-3.5 w-3.5" />
          </span>
        </div>

        {/* Before / After Clean Labels */}
        <div className="pointer-events-none absolute bottom-4 left-4 z-10 rounded bg-white/85 backdrop-blur-md px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-900">
          RAW BEFORE
        </div>
        <div className="pointer-events-none absolute bottom-4 right-4 z-10 rounded bg-zinc-950/80 backdrop-blur-md px-2.5 py-1 font-mono text-[11px] font-medium text-white">
          GRADED · {current.label.toUpperCase()}
        </div>

        {/* Floating Tone Curve & Histogram Card */}
        <div className="white-blur-panel absolute top-4 right-4 z-20 hidden sm:flex w-48 flex-col gap-2 rounded-xl border border-white/90 p-3 text-xs text-zinc-900">
          <div className="flex items-center justify-between border-b border-zinc-900/10 pb-1.5">
            <span className="font-semibold">Tone Curve</span>
            <span className="font-mono text-[10px] text-zinc-500 tabular-nums">{current.exposure}</span>
          </div>
          <svg viewBox="0 0 120 64" className="h-16 w-full rounded bg-white/80 border border-zinc-200/70">
            <line x1="0" y1="64" x2="120" y2="0" stroke="#E4E4E7" strokeWidth="1" strokeDasharray="3 3" />
            <motion.path
              d={current.curvePath}
              fill="none"
              stroke="#09090B"
              strokeWidth="2"
              transition={{ duration: 0.35 }}
            />
          </svg>
          <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500 tabular-nums">
            <span>Blacks {current.blacks}</span>
            <span>Bloom {whiteBloom}%</span>
          </div>
        </div>
      </div>

      {/* Live Tool Control Bar */}
      <div className="white-blur-panel flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-200/70 px-4 py-3">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-zinc-100/90 p-1">
          {(Object.keys(GRADE_PRESETS) as GradePresetId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => handlePresetChange(id)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                preset === id
                  ? 'bg-white text-zinc-950 shadow-sm'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              {GRADE_PRESETS[id].label}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2.5 text-xs font-medium text-zinc-800">
          <span className="whitespace-nowrap">White Bloom</span>
          <input
            type="range"
            min={0}
            max={100}
            value={whiteBloom}
            onChange={(e) => setWhiteBloom(Number(e.target.value))}
            className="w-24 accent-zinc-950 cursor-pointer"
          />
          <span className="font-mono text-[11px] text-zinc-500 tabular-nums w-8">{whiteBloom}%</span>
        </label>

        <label className="flex items-center gap-2.5 text-xs font-medium text-zinc-800">
          <span className="whitespace-nowrap">Split</span>
          <input
            type="range"
            min={10}
            max={90}
            value={splitPos}
            onChange={(e) => setSplitPos(Number(e.target.value))}
            className="w-20 accent-zinc-950 cursor-pointer"
          />
        </label>
      </div>
    </div>
  );
};
