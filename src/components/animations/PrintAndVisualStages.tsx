import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Eye, Layers, Sparkles, Grid, Play, Pause, Columns3 } from 'lucide-react';
import { INSPIRATION_ASSETS } from '../../data/adobeProgrammes';

/* ============================================================================
   1. ADOBE PHOTOSHOP — Layer Masking, Volumetric White Blur & Compositing
============================================================================ */
export const PhotoshopStage: React.FC = () => {
  const [mistRadius, setMistRadius] = useState(26);
  const [blendMode, setBlendMode] = useState<'screen' | 'soft-light' | 'difference' | 'normal'>('screen');
  const [showMask, setShowMask] = useState(true);
  const [compositeCat, setCompositeCat] = useState(true);

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      {/* Main Interactive Canvas */}
      <div className="relative flex-1 min-h-[360px] overflow-hidden rounded-2xl bg-zinc-950 border border-zinc-200/80 shadow-inner">
        {/* Base Layer: Baroque Angels & Smoke */}
        <motion.img
          src={INSPIRATION_ASSETS.angelsSmoke}
          alt="Baroque winged figures emerging through volumetric smoke"
          referrerPolicy="no-referrer"
          initial={{ scale: 1.06 }}
          animate={{ scale: [1.02, 1.07, 1.02] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="h-full w-full object-cover object-center"
        />

        {/* Layer 2: Surreal Masked Double-Exposure Composite (Punk Cat Chrome Visor) */}
        {compositeCat && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.42, 0.72, 0.42],
              scale: [1, 1.04, 1],
            }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-0"
            style={{
              mixBlendMode: blendMode,
              maskImage: 'radial-gradient(ellipse 56% 52% at 50% 48%, black 32%, transparent 74%)',
              WebkitMaskImage: 'radial-gradient(ellipse 56% 52% at 50% 48%, black 32%, transparent 74%)',
            }}
          >
            <img
              src={INSPIRATION_ASSETS.punkCat}
              alt="Punk cat chrome sunglasses blended layer"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center grayscale contrast-125"
            />
          </motion.div>
        )}

        {/* Layer 3: Sculpted Volumetric White Mist Blurs */}
        <motion.div
          aria-hidden="true"
          animate={{ x: ['-6%', '7%', '-6%'], opacity: [0.55, 0.85, 0.55] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -bottom-12 -left-16 h-64 w-[75%] rounded-full bg-white"
          style={{ filter: `blur(${mistRadius + 16}px)` }}
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: ['5%', '-8%', '5%'], y: ['0%', '-6%', '0%'], opacity: [0.45, 0.78, 0.45] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-12 -right-12 h-56 w-[62%] rounded-full bg-white"
          style={{ filter: `blur(${mistRadius + 22}px)` }}
        />

        {/* Feathered White Blur Frame Edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            boxShadow: `inset 0 0 ${Math.round(mistRadius * 2.4)}px rgba(255,255,255,0.72)`,
          }}
        />

        {/* Animated Marching Ants Selection Path + Soft Brush Cursor */}
        {showMask && (
          <svg
            viewBox="0 0 800 480"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {/* Central Angel Lasso Selection */}
            <path
              d="M 332 42 C 355 55, 378 82, 398 76 C 424 68, 456 44, 476 58 C 468 95, 446 118, 444 148 C 460 175, 448 212, 412 224 C 384 232, 355 204, 358 168 C 344 134, 326 92, 332 42 Z"
              fill="rgba(255,255,255,0.08)"
              stroke="#ffffff"
              strokeWidth="1.75"
              strokeDasharray="7 7"
              className="animate-marching-ants"
            />
            {/* Mask Feather Callout Line */}
            <line x1="454" y1="115" x2="542" y2="86" stroke="rgba(255,255,255,0.85)" strokeWidth="1" />
            <circle cx="454" cy="115" r="3.5" fill="#31A8FF" stroke="#ffffff" strokeWidth="1.5" />
            <text
              x="550"
              y="90"
              fill="#ffffff"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
              letterSpacing="0.04em"
            >
              MASK FEATHER · {mistRadius}px
            </text>
          </svg>
        )}

        {/* Animated Soft Airbrush Reticle */}
        <motion.div
          aria-hidden="true"
          animate={{
            x: [110, 320, 490, 250, 110],
            y: [220, 140, 240, 290, 220],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-0 left-0 flex items-center justify-center rounded-full border border-white/90 shadow-[0_0_24px_rgba(255,255,255,0.9)]"
          style={{
            width: Math.max(38, mistRadius * 2.1),
            height: Math.max(38, mistRadius * 2.1),
            background: 'radial-gradient(circle, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 70%)',
          }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white" />
        </motion.div>

        {/* Floating Frosted Layers Inspector (Top Right) */}
        <div className="white-blur-panel absolute top-4 right-4 hidden sm:flex w-52 flex-col gap-1.5 rounded-xl border border-white/90 p-3 text-xs text-zinc-900">
          <div className="flex items-center justify-between border-b border-zinc-900/10 pb-1.5">
            <span className="font-semibold tracking-tight flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-sky-600" />
              Layers
            </span>
            <span className="font-mono text-[10px] text-zinc-500 uppercase">{blendMode}</span>
          </div>
          <div className="flex items-center justify-between py-1 text-[11px]">
            <span className="font-medium text-zinc-900">White Vapor Blur</span>
            <span className="font-mono text-zinc-500 tabular-nums">{mistRadius}px</span>
          </div>
          <div className="flex items-center justify-between py-1 text-[11px]">
            <span className={compositeCat ? 'font-medium text-zinc-900' : 'text-zinc-400 line-through'}>
              Cat Visor Composite
            </span>
            <span className="font-mono text-zinc-500">{compositeCat ? 'ON' : 'OFF'}</span>
          </div>
          <div className="flex items-center justify-between py-1 text-[11px]">
            <span className="font-medium text-zinc-900">Angels Chiaroscuro</span>
            <span className="font-mono text-zinc-500">100%</span>
          </div>
        </div>
      </div>

      {/* Live Tool Control Bar */}
      <div className="white-blur-panel flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-200/70 px-4 py-3">
        <label className="flex items-center gap-3 text-xs font-medium text-zinc-800">
          <span className="whitespace-nowrap">White Mist Blur</span>
          <input
            type="range"
            min={0}
            max={48}
            value={mistRadius}
            onChange={(e) => setMistRadius(Number(e.target.value))}
            className="w-28 accent-zinc-950 cursor-pointer"
          />
          <span className="font-mono text-[11px] text-zinc-500 tabular-nums w-8">{mistRadius}px</span>
        </label>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg bg-zinc-100/90 p-1">
            {(['screen', 'soft-light', 'difference'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setBlendMode(mode)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  blendMode === mode
                    ? 'bg-white text-zinc-950 shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {mode === 'soft-light' ? 'Soft Light' : mode.charAt(0).toUpperCase() + mode.slice(1)}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setCompositeCat((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              compositeCat
                ? 'border-zinc-950 bg-zinc-950 text-white'
                : 'border-zinc-300 bg-white text-zinc-800 hover:border-zinc-500'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Blend Visor
          </button>

          <button
            type="button"
            onClick={() => setShowMask((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showMask
                ? 'border-zinc-950 bg-white text-zinc-950'
                : 'border-zinc-300 bg-white/60 text-zinc-500 hover:text-zinc-900'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            Mask Paths
          </button>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   2. ADOBE ILLUSTRATOR — Live Pen Tool Bezier Trace & Infinite Vector Math
============================================================================ */
export const IllustratorStage: React.FC = () => {
  const [viewMode, setViewMode] = useState<'split' | 'outline' | 'artwork'>('split');
  const [whiteFade, setWhiteFade] = useState(62);
  const [isPlaying, setIsPlaying] = useState(true);

  // Bezier spiky mohawk + chrome sunglasses path mapped to 800x480 canvas
  const spikeCrownPath =
    'M 195 258 L 155 170 L 235 204 L 222 102 L 288 172 L 320 62 L 368 158 L 418 42 L 456 156 L 522 68 L 538 174 L 614 114 L 582 212 L 664 180 L 610 264';
  const leftLensPath =
    'M 176 254 C 195 224, 305 220, 366 244 C 382 250, 386 270, 376 296 C 354 344, 248 358, 198 320 C 174 300, 166 274, 176 254 Z';
  const rightLensPath =
    'M 434 244 C 496 220, 606 224, 624 254 C 634 274, 626 300, 602 320 C 552 358, 446 344, 424 296 C 414 270, 418 250, 434 244 Z';
  const bridgePath = 'M 362 256 C 386 238, 414 238, 438 256';

  const anchorPoints = [
    { x: 155, y: 170 },
    { x: 222, y: 102 },
    { x: 320, y: 62 },
    { x: 418, y: 42 },
    { x: 522, y: 68 },
    { x: 614, y: 114 },
    { x: 664, y: 180 },
    { x: 176, y: 254 },
    { x: 366, y: 244 },
    { x: 434, y: 244 },
    { x: 624, y: 254 },
  ];

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="relative flex-1 min-h-[360px] overflow-hidden rounded-2xl bg-white border border-zinc-200/80">
        {/* Background Raster Reference softened by White Blur Fade */}
        {viewMode !== 'outline' && (
          <div className="absolute inset-0">
            <img
              src={INSPIRATION_ASSETS.punkCat}
              alt="Punk spiky cat with wrap-around sunglasses"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center transition-all duration-300"
              style={{
                filter: `blur(${Math.round((whiteFade / 100) * 14)}px)`,
                opacity: Math.max(0.14, 1 - whiteFade / 115),
              }}
            />
            {/* Milky white wash veil */}
            <div
              className="absolute inset-0 bg-white transition-opacity duration-200"
              style={{ opacity: whiteFade / 125 }}
            />
          </div>
        )}

        {/* Crisp Architectural Artboard Grid in Outline Mode */}
        {viewMode === 'outline' && (
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(24,24,27,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(24,24,27,0.05) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
        )}

        {/* Vector SVG Construction Layer */}
        <svg viewBox="0 0 800 480" className="relative z-10 h-full w-full">
          {/* Bezier Handle Guides */}
          <g stroke="#0284C7" strokeWidth="1" opacity={viewMode === 'artwork' ? 0.25 : 0.85}>
            <line x1="255" y1="210" x2="366" y2="244" />
            <circle cx="255" cy="210" r="3" fill="#0284C7" />
            <line x1="545" y1="210" x2="434" y2="244" />
            <circle cx="545" cy="210" r="3" fill="#0284C7" />
            <line x1="378" y1="42" x2="458" y2="42" />
            <circle cx="378" cy="42" r="3" fill="#0284C7" />
            <circle cx="458" cy="42" r="3" fill="#0284C7" />
          </g>

          {/* Spiky Mohawk Vector Silhouette */}
          <motion.path
            d={spikeCrownPath}
            fill={viewMode === 'artwork' ? 'rgba(255, 154, 0, 0.14)' : 'none'}
            stroke={viewMode === 'outline' ? '#09090B' : '#EA580C'}
            strokeWidth={viewMode === 'outline' ? 1.5 : 3}
            strokeLinejoin="miter"
            strokeLinecap="square"
            initial={{ pathLength: 0 }}
            animate={isPlaying ? { pathLength: [0, 1, 1] } : { pathLength: 1 }}
            transition={{ duration: 4.5, repeat: isPlaying ? Infinity : 0, repeatDelay: 1.4, ease: 'easeInOut' }}
          />

          {/* Chrome Wrap-Around Lenses */}
          <motion.path
            d={leftLensPath}
            fill={viewMode === 'outline' ? 'none' : 'rgba(9, 9, 11, 0.88)'}
            stroke={viewMode === 'outline' ? '#09090B' : '#0284C7'}
            strokeWidth={viewMode === 'outline' ? 1.5 : 2.5}
            initial={{ pathLength: 0 }}
            animate={isPlaying ? { pathLength: [0, 1, 1] } : { pathLength: 1 }}
            transition={{ duration: 3.4, delay: 0.4, repeat: isPlaying ? Infinity : 0, repeatDelay: 2.5, ease: 'easeInOut' }}
          />
          <motion.path
            d={rightLensPath}
            fill={viewMode === 'outline' ? 'none' : 'rgba(9, 9, 11, 0.88)'}
            stroke={viewMode === 'outline' ? '#09090B' : '#0284C7'}
            strokeWidth={viewMode === 'outline' ? 1.5 : 2.5}
            initial={{ pathLength: 0 }}
            animate={isPlaying ? { pathLength: [0, 1, 1] } : { pathLength: 1 }}
            transition={{ duration: 3.4, delay: 0.7, repeat: isPlaying ? Infinity : 0, repeatDelay: 2.5, ease: 'easeInOut' }}
          />
          <path
            d={bridgePath}
            fill="none"
            stroke={viewMode === 'outline' ? '#09090B' : '#0284C7'}
            strokeWidth="2.5"
          />

          {/* Vector Specular Glint */}
          {viewMode !== 'outline' && (
            <>
              <path d="M 214 256 L 266 248 L 244 304 L 204 304 Z" fill="rgba(255,255,255,0.22)" />
              <path d="M 468 256 L 520 248 L 498 304 L 458 304 Z" fill="rgba(255,255,255,0.22)" />
            </>
          )}

          {/* Square Anchor Nodes */}
          {viewMode !== 'artwork' &&
            anchorPoints.map((pt, idx) => (
              <rect
                key={idx}
                x={pt.x - 4}
                y={pt.y - 4}
                width="8"
                height="8"
                fill="#FFFFFF"
                stroke="#0284C7"
                strokeWidth="1.75"
              />
            ))}
        </svg>

        {/* Infinite 800% Vector Sharpness Loupe (Bottom Left) */}
        <div className="white-blur-panel absolute bottom-4 left-4 z-20 flex items-center gap-3 rounded-xl border border-zinc-200/80 px-3.5 py-2.5">
          <svg viewBox="0 0 48 48" className="h-10 w-10 rounded-lg border border-zinc-200 bg-white shrink-0">
            <line x1="0" y1="24" x2="48" y2="24" stroke="#E4E4E7" strokeWidth="1" />
            <line x1="24" y1="0" x2="24" y2="48" stroke="#E4E4E7" strokeWidth="1" />
            <path d="M 8 42 L 24 6 L 40 42" fill="none" stroke="#09090B" strokeWidth="2.5" />
            <rect x="21" y="3" width="6" height="6" fill="#fff" stroke="#0284C7" strokeWidth="1.5" />
          </svg>
          <div className="text-xs leading-snug">
            <div className="font-mono font-semibold text-zinc-950 tabular-nums">800% Zoom · 0px Blur</div>
            <div className="text-zinc-500">11 mathematical anchor nodes</div>
          </div>
        </div>
      </div>

      {/* Live Tool Control Bar */}
      <div className="white-blur-panel flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-200/70 px-4 py-3">
        <div className="flex items-center gap-1 rounded-lg bg-zinc-100/90 p-1">
          {([
            ['split', 'Trace Split'],
            ['outline', 'Outline (Cmd+Y)'],
            ['artwork', 'Vector Fill'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setViewMode(id)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === id
                  ? 'bg-white text-zinc-950 shadow-sm'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-3 text-xs font-medium text-zinc-800">
          <span className="whitespace-nowrap">White Photo Veil</span>
          <input
            type="range"
            min={15}
            max={95}
            value={whiteFade}
            onChange={(e) => setWhiteFade(Number(e.target.value))}
            className="w-24 accent-zinc-950 cursor-pointer"
          />
          <span className="font-mono text-[11px] text-zinc-500 tabular-nums w-8">{whiteFade}%</span>
        </label>

        <button
          type="button"
          onClick={() => setIsPlaying((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-950 bg-zinc-950 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {isPlaying ? 'Pause Pen' : 'Trace Path'}
        </button>
      </div>
    </div>
  );
};

/* ============================================================================
   3. ADOBE INDESIGN — Editorial Spreads, Magenta Guides & Text Wrap
============================================================================ */
export const InDesignStage: React.FC = () => {
  const [showGuides, setShowGuides] = useState(true);
  const [columns, setColumns] = useState<3 | 6 | 12>(6);
  const [spreadIndex, setSpreadIndex] = useState<0 | 1>(0);

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="relative flex-1 min-h-[360px] flex items-center justify-center overflow-hidden rounded-2xl bg-zinc-100/80 p-5 sm:p-8 border border-zinc-200/80">
        {/* Soft white ambient blur under the printed publication */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-3xl bg-white/80 blur-2xl"
        />

        {/* Print Bleed Border (Red hairline when guides active) */}
        <motion.div
          key={spreadIndex}
          initial={{ opacity: 0.25, filter: 'blur(12px)', scale: 0.98 }}
          animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className={`relative z-10 grid w-full max-w-[660px] aspect-[16/10] grid-cols-2 bg-white shadow-[0_24px_60px_-20px_rgba(9,9,11,0.22)] transition-all ${
            showGuides ? 'ring-1 ring-rose-400/80 ring-offset-8 ring-offset-white/60' : ''
          }`}
        >
          {/* Center Spine Fold Shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-8 -translate-x-1/2"
            style={{
              background:
                'linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.08) 48%, rgba(0,0,0,0.03) 52%, rgba(0,0,0,0) 100%)',
            }}
          />

          {/* Dynamic Column & Baseline Grid Overlay */}
          {showGuides && (
            <div className="pointer-events-none absolute inset-4 z-30 flex flex-col justify-between">
              {/* Column Gutters */}
              <div
                className="absolute inset-0 grid gap-2"
                style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
              >
                {Array.from({ length: columns }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-full border-x border-fuchsia-500/35 bg-fuchsia-500/[0.03]"
                  />
                ))}
              </div>
              {/* Baseline Horizontal Guides */}
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    'linear-gradient(to bottom, rgba(14, 165, 233, 0.22) 1px, transparent 1px)',
                  backgroundSize: '100% 18px',
                }}
              />
              {/* Outer Magenta Margin Frame */}
              <div className="absolute inset-0 border border-fuchsia-500/70" />
            </div>
          )}

          {spreadIndex === 0 ? (
            <>
              {/* Left Page: Editorial Monograph Title & Column Copy */}
              <div className="relative flex flex-col justify-between p-6 sm:p-7">
                <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
                  <span>FRENZY EDITIONS</span>
                  <span>04</span>
                </div>
                <div className="space-y-3">
                  <h4 className="font-display text-2xl sm:text-3xl font-bold leading-[1.02] tracking-tight text-zinc-950">
                    Sculpting Light in White Haze
                  </h4>
                  <p className="text-[11px] leading-relaxed text-zinc-600">
                    Swiss grid geometry gives dramatic chiaroscuro imagery room to breathe. Every
                    baseline aligns cleanly across facing pages so typography holds quiet authority.
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-zinc-200 pt-2 text-[10px] text-zinc-500">
                  <span>Issue 09 · Paris</span>
                  <span className="font-mono">300 DPI · CMYK</span>
                </div>
              </div>

              {/* Right Page: Full-bleed Framed Plate + Contour Wrap Callout */}
              <div className="relative flex flex-col justify-between p-6 sm:p-7">
                <div className="relative h-[78%] w-full overflow-hidden bg-zinc-950">
                  <img
                    src={INSPIRATION_ASSETS.angelsSmoke}
                    alt="Editorial print plate of winged statues in smoke"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  {/* Soft white-blur paper mist vignette */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white/85 via-white/30 to-transparent blur-[2px]" />
                  {showGuides && (
                    <div className="pointer-events-none absolute inset-0 border border-sky-500">
                      <span className="absolute top-1 left-1 bg-sky-500 px-1 text-[9px] font-mono text-white">
                        LINK: ANGELS.PSD
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
                  <span>Fig 01. Volumetric Smoke Study</span>
                  <span>05</span>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Spread 2 Left: Gallery Curated Spread */}
              <div className="relative flex flex-col justify-between p-6 sm:p-7">
                <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
                  <span>LOOKBOOK ARCHIVE</span>
                  <span>12</span>
                </div>
                <div className="relative h-[68%] w-full overflow-hidden border border-zinc-200 bg-white">
                  <img
                    src={INSPIRATION_ASSETS.frenzyGallery}
                    alt="Frenzy Paris editorial exhibition plate"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="text-[10px] text-zinc-500">
                  Spatial framing · 6-column modular grid
                </div>
              </div>

              {/* Spread 2 Right: Punk Cat Editorial Feature */}
              <div className="relative flex flex-col justify-between p-6 sm:p-7">
                <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
                  <span>PORTRAIT SERIES</span>
                  <span>13</span>
                </div>
                <div className="grid grid-cols-5 gap-3 items-center">
                  <div className="col-span-3 overflow-hidden aspect-[4/5] bg-zinc-100">
                    <img
                      src={INSPIRATION_ASSETS.punkCat}
                      alt="Flash portrait print feature"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <div className="font-display text-sm font-bold leading-tight text-zinc-950">
                      Chrome & Flash
                    </div>
                    <p className="text-[10px] leading-relaxed text-zinc-600">
                      Master pages keep captions, folios, and gutters locked across all 48 spreads.
                    </p>
                  </div>
                </div>
                <div className="border-t border-zinc-200 pt-2 text-[10px] font-mono text-zinc-500">
                  BLEED 3MM · PANTONE COOL GRAY
                </div>
              </div>
            </>
          )}
        </motion.div>
      </div>

      {/* Live Tool Control Bar */}
      <div className="white-blur-panel flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-200/70 px-4 py-3">
        <button
          type="button"
          onClick={() => setShowGuides((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            showGuides
              ? 'border-rose-500 bg-rose-50 text-rose-700'
              : 'border-zinc-950 bg-zinc-950 text-white'
          }`}
        >
          <Grid className="h-3.5 w-3.5" />
          {showGuides ? 'Press W: Hide Guides' : 'Press W: Show Guides'}
        </button>

        <div className="flex items-center gap-1 rounded-lg bg-zinc-100/90 p-1">
          <Columns3 className="ml-2 mr-1 h-3.5 w-3.5 text-zinc-500" />
          {([3, 6, 12] as const).map((col) => (
            <button
              key={col}
              type="button"
              onClick={() => setColumns(col)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                columns === col
                  ? 'bg-white text-zinc-950 shadow-sm'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              {col} Col
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-zinc-100/90 p-1">
          {([
            [0, 'Spread 04–05'],
            [1, 'Spread 12–13'],
          ] as const).map(([idx, label]) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSpreadIndex(idx)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                spreadIndex === idx
                  ? 'bg-white text-zinc-950 shadow-sm'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
