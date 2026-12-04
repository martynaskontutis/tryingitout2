import React, { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Keyboard, Sparkles, Compass, Trophy } from 'lucide-react';
import {
  ADOBE_PROGRAMMES,
  AdobeProgramme,
  CLIENT_BRIEFS,
  ProgrammeId,
  getProgrammeById,
} from './data/adobeProgrammes';
import { AdobeIconButton, AdobeIconTile } from './components/AdobeIcon';
import { WhiteBlurBackdrop, WhiteBlurTransitionVeil } from './components/WhiteBlurBackdrop';
import {
  PhotoshopStage,
  IllustratorStage,
  InDesignStage,
} from './components/animations/PrintAndVisualStages';
import {
  AfterEffectsStage,
  PremiereStage,
  LightroomStage,
} from './components/animations/MotionAndPhotoStages';
import { BriefGamePanel } from './components/BriefGamePanel';
import { WorkflowComparison } from './components/WorkflowComparison';

type AppMode = 'explore' | 'game';

function renderStageAnimation(id: ProgrammeId) {
  switch (id) {
    case 'ps':
      return <PhotoshopStage />;
    case 'ai':
      return <IllustratorStage />;
    case 'id':
      return <InDesignStage />;
    case 'ae':
      return <AfterEffectsStage />;
    case 'pr':
      return <PremiereStage />;
    case 'lr':
      return <LightroomStage />;
  }
}

export default function App() {
  const [mode, setMode] = useState<AppMode>('explore');
  const [activeId, setActiveId] = useState<ProgrammeId>('ps');
  const [exploredIds, setExploredIds] = useState<ProgrammeId[]>(['ps']);
  const [whiteBlurAtmosphere, setWhiteBlurAtmosphere] = useState(76);
  const [transitionCounter, setTransitionCounter] = useState(0);

  // Brief Challenge Game state
  const [briefIndex, setBriefIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [missedCurrent, setMissedCurrent] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<ProgrammeId | null>(null);
  const [answerState, setAnswerState] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [isGameFinished, setIsGameFinished] = useState(false);

  const activeProgramme = getProgrammeById(activeId);
  const currentBrief = CLIENT_BRIEFS[briefIndex];

  const triggerStageSwitch = useCallback((nextId: ProgrammeId) => {
    setActiveId(nextId);
    setTransitionCounter((c) => c + 1);
    setExploredIds((prev) => (prev.includes(nextId) ? prev : [...prev, nextId]));
  }, []);

  const handleSelectIcon = useCallback(
    (programme: AdobeProgramme) => {
      if (mode === 'explore') {
        triggerStageSwitch(programme.id);
        return;
      }

      // Game mode interaction
      if (isGameFinished || answerState === 'correct') {
        return;
      }

      setSelectedAnswer(programme.id);
      if (programme.id === currentBrief.correctProgramme) {
        setAnswerState('correct');
        triggerStageSwitch(programme.id);
        if (!missedCurrent) {
          setScore((s) => s + 1);
          setStreak((st) => st + 1);
        }
      } else {
        setAnswerState('wrong');
        setMissedCurrent(true);
        setStreak(0);
        // Preview what the wrongly chosen tool actually does so the student learns visually
        triggerStageSwitch(programme.id);
      }
    },
    [mode, isGameFinished, answerState, currentBrief, missedCurrent, triggerStageSwitch]
  );

  const handleStartGame = () => {
    setMode('game');
    setBriefIndex(0);
    setScore(0);
    setStreak(0);
    setMissedCurrent(false);
    setSelectedAnswer(null);
    setAnswerState('idle');
    setIsGameFinished(false);
    setTransitionCounter((c) => c + 1);
    const stageEl = document.getElementById('stage');
    stageEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleExitGame = () => {
    setMode('explore');
    setSelectedAnswer(null);
    setAnswerState('idle');
  };

  const handleNextBrief = () => {
    if (briefIndex + 1 >= CLIENT_BRIEFS.length) {
      setIsGameFinished(true);
      return;
    }
    setBriefIndex((i) => i + 1);
    setMissedCurrent(false);
    setSelectedAnswer(null);
    setAnswerState('idle');
    setTransitionCounter((c) => c + 1);
  };

  const handleJumpToProgramme = (programme: AdobeProgramme) => {
    setMode('explore');
    triggerStageSwitch(programme.id);
    const stageEl = document.getElementById('stage');
    stageEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const marqueeItems = [
    'Photoshop — Masking & Mist',
    'Illustrator — Bezier Vectors',
    'InDesign — Swiss Grids',
    'After Effects — 3D Spatial Motion',
    'Premiere Pro — Rhythm & Cuts',
    'Lightroom — Tone Curves',
  ];

  return (
    <div className="relative min-h-screen text-zinc-950 selection:bg-zinc-950 selection:text-white">
      {/* Multi-layered Drifting White Blur Environment */}
      <WhiteBlurBackdrop blurIntensity={whiteBlurAtmosphere} />

      {/* Strict 3-Zone Top Bar Contract with Heavy Frosted White Blur */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-white/70 backdrop-blur-2xl">
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-8 px-6">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="#stage"
            onClick={(e) => {
              e.preventDefault();
              setMode('explore');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-lg font-bold tracking-tight text-zinc-950 whitespace-nowrap shrink-0"
          >
            Atelier Blur
          </a>

          {/* Zone 2: Clean single-line text nav links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600">
            <a
              href="#stage"
              onClick={() => setMode('explore')}
              className="hover:text-zinc-950 transition-colors whitespace-nowrap shrink-0"
            >
              Studio Stage
            </a>
            <a
              href="#workflow"
              className="hover:text-zinc-950 transition-colors whitespace-nowrap shrink-0"
            >
              Workflow
            </a>
            <a
              href="#inspiration"
              className="hover:text-zinc-950 transition-colors whitespace-nowrap shrink-0"
            >
              References
            </a>
            <button
              type="button"
              onClick={handleStartGame}
              className="hover:text-zinc-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Brief Game
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            {mode === 'explore' ? (
              <button
                type="button"
                onClick={handleStartGame}
                className="rounded-xl bg-zinc-950 px-4 py-2 text-xs font-medium text-white hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Play Brief Game
              </button>
            ) : (
              <button
                type="button"
                onClick={handleExitGame}
                className="rounded-xl border border-zinc-950 bg-white px-4 py-2 text-xs font-medium text-zinc-950 hover:bg-zinc-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Back to Studio
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Above-the-Fold Interactive Mentoring Studio */}
      <main id="stage" className="relative mx-auto max-w-[1320px] px-6 pt-8 pb-16">
        {/* Studio Header Row & Workspace Controls */}
        <div className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
              <span>Graphic Design Mentorship</span>
              <span aria-hidden="true">·</span>
              <span>Interactive Adobe Suite Playground</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-zinc-800 tabular-nums">
                {exploredIds.length} / {ADOBE_PROGRAMMES.length} Studied
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold leading-[1.04] tracking-tight text-zinc-950 text-balance">
              Press any Adobe icon to see what it creates in motion.
            </h1>
          </div>

          {/* Workspace Mode Switch & Ambient White Blur Slider */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 rounded-xl border border-zinc-200/80 bg-white/75 backdrop-blur-xl p-1">
              <button
                type="button"
                onClick={() => setMode('explore')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === 'explore'
                    ? 'bg-zinc-950 text-white'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                <Compass className="h-3.5 w-3.5" />
                Explore Suite
              </button>
              <button
                type="button"
                onClick={handleStartGame}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === 'game'
                    ? 'bg-zinc-950 text-white'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                <Trophy className="h-3.5 w-3.5" />
                Client Brief Game
              </button>
            </div>

            <label className="white-blur-panel flex items-center gap-2.5 rounded-xl border border-zinc-200/80 px-3.5 py-2 text-xs font-medium text-zinc-800">
              <Sparkles className="h-3.5 w-3.5 text-zinc-500 shrink-0" />
              <span className="whitespace-nowrap">White Haze</span>
              <input
                type="range"
                min={20}
                max={100}
                value={whiteBlurAtmosphere}
                onChange={(e) => setWhiteBlurAtmosphere(Number(e.target.value))}
                aria-label="Ambient white blur intensity"
                className="w-20 accent-zinc-950 cursor-pointer"
              />
            </label>
          </div>
        </div>

        {/* Pressable Adobe Software Icon Dock — Floating in Luminous White Blur */}
        <section
          aria-label="Adobe programmes selector"
          className="relative mb-8"
        >
          {/* Heavy soft white cloud halo directly beneath the dock */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -inset-y-4 -z-10 rounded-[36px] bg-white/90 blur-2xl"
          />

          <div className="white-blur-panel flex flex-col gap-3 rounded-[24px] border border-zinc-200/80 p-3.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="grid grid-cols-3 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              {ADOBE_PROGRAMMES.map((programme) => {
                const isSelectedInGame =
                  mode === 'game' && selectedAnswer === programme.id;
                const statusFeedback = isSelectedInGame
                  ? answerState === 'correct'
                    ? 'correct'
                    : answerState === 'wrong'
                      ? 'wrong'
                      : null
                  : null;

                return (
                  <AdobeIconButton
                    key={programme.id}
                    programme={programme}
                    isActive={
                      mode === 'explore'
                        ? activeId === programme.id
                        : selectedAnswer === programme.id
                    }
                    isExplored={exploredIds.includes(programme.id)}
                    isChallengeMode={mode === 'game'}
                    statusFeedback={statusFeedback}
                    onSelect={handleSelectIcon}
                  />
                );
              })}
            </div>

            <div className="hidden xl:flex flex-col items-end pr-3 text-right">
              <span className="text-xs font-semibold text-zinc-950">
                {mode === 'game'
                  ? 'Pick the right tool for the brief'
                  : `${activeProgramme.name}`}
              </span>
              <span className="text-xs text-zinc-500">
                {mode === 'game'
                  ? 'Press any icon to test your instinct'
                  : activeProgramme.discipline}
              </span>
            </div>
          </div>
        </section>

        {/* Primary 2-Zone Interactive Stage + Mentor / Game Panel */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {/* Dominant Left Zone (8 cols): Live Animated Software Showcase */}
          <div className="relative lg:col-span-8 flex flex-col">
            {/* Soft white-blur luminous framing behind the stage */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-5 -z-10 rounded-[36px] bg-white/90 blur-3xl"
            />

            <div className="white-blur-panel relative flex flex-1 flex-col rounded-[26px] border border-zinc-200/80 p-4 sm:p-5">
              {/* Signature White-Blur Optical Transition Veil */}
              <WhiteBlurTransitionVeil triggerKey={`${activeId}-${transitionCounter}`} />

              {/* Stage Header Bar */}
              <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3 px-1">
                <div className="flex items-center gap-3">
                  <AdobeIconTile programme={activeProgramme} size="sm" />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display text-base font-bold tracking-tight text-zinc-950">
                        {activeProgramme.name}
                      </span>
                      <span aria-hidden="true" className="text-zinc-300">/</span>
                      <span className="text-xs text-zinc-500">{activeProgramme.engineType}</span>
                    </div>
                  </div>
                </div>

                <div className="text-xs text-zinc-500 font-mono">
                  {mode === 'game' && answerState === 'idle'
                    ? 'Awaiting your tool choice'
                    : `Interactive Demo · ${activeProgramme.code}`}
                </div>
              </div>

              {/* Active Software Live Animation */}
              <div className="relative flex-1">
                {mode === 'game' && answerState === 'idle' && !isGameFinished ? (
                  /* Dreamy Heavy White Blur Mystery Curtain while thinking in Brief Game */
                  <div className="relative flex h-full min-h-[420px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-50 p-8 text-center">
                    <img
                      src={currentBrief.visualAsset}
                      alt={currentBrief.visualCaption}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 h-full w-full object-cover scale-105 blur-[26px] opacity-55"
                    />
                    <div className="absolute inset-0 bg-white/65 backdrop-blur-2xl" />
                    <div className="relative z-10 max-w-md space-y-3">
                      <div className="text-xs font-mono text-zinc-600">
                        BRIEF {String(briefIndex + 1).padStart(2, '0')} · ANIMATION LOCKED
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 text-balance">
                        Which Adobe programme brings this brief to life?
                      </h3>
                      <p className="text-sm leading-relaxed text-zinc-700">
                        Read the art director brief on the right, then press one of the six Adobe
                        icons above to clear the white mist and reveal the workflow.
                      </p>
                    </div>
                  </div>
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeId}
                      initial={{ opacity: 0.2, filter: 'blur(14px)' }}
                      animate={{ opacity: 1, filter: 'blur(0px)' }}
                      exit={{ opacity: 0.2, filter: 'blur(14px)' }}
                      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full"
                    >
                      {renderStageAnimation(activeId)}
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>
            </div>
          </div>

          {/* Right Zone (4 cols): Mentor Notes Card OR Brief Challenge Game Panel */}
          <div className="lg:col-span-4 flex flex-col">
            {mode === 'game' ? (
              <BriefGamePanel
                brief={currentBrief}
                briefIndex={briefIndex}
                totalBriefs={CLIENT_BRIEFS.length}
                score={score}
                streak={streak}
                selectedAnswer={selectedAnswer}
                answerState={answerState}
                isFinished={isGameFinished}
                onNextBrief={handleNextBrief}
                onRestart={handleStartGame}
                onExitGame={handleExitGame}
              />
            ) : (
              <AnimatePresence mode="wait">
                <motion.aside
                  key={activeProgramme.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="white-blur-panel flex h-full flex-col justify-between rounded-[26px] border border-zinc-200/80 p-6 sm:p-7"
                >
                  <div className="space-y-6">
                    {/* Programme Header */}
                    <div className="space-y-2 border-b border-zinc-200/80 pb-5">
                      <div className="text-xs text-zinc-500">
                        Mentor Guide · {activeProgramme.discipline}
                      </div>
                      <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 text-balance">
                        {activeProgramme.tagline}
                      </h2>
                    </div>

                    {/* Core Concept Explanation */}
                    <p className="text-sm leading-relaxed text-zinc-700">
                      {activeProgramme.mentorSummary}
                    </p>

                    {/* Real-World Deliverables (Clean Typographic List — Zero Pills) */}
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-zinc-950">
                        What designers build here
                      </div>
                      <div className="text-sm leading-relaxed text-zinc-600">
                        {activeProgramme.deliverables.join(' · ')}
                      </div>
                    </div>

                    {/* Essential Keyboard Shortcut */}
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200/80 bg-white/80 px-4 py-3">
                      <div className="flex items-center gap-2.5 text-xs text-zinc-600">
                        <Keyboard className="h-4 w-4 text-zinc-400 shrink-0" />
                        <span>{activeProgramme.essentialShortcut.label}</span>
                      </div>
                      <kbd className="font-mono text-xs font-semibold text-zinc-950 whitespace-nowrap shrink-0">
                        {activeProgramme.essentialShortcut.keys}
                      </kbd>
                    </div>

                    {/* Art Director Pro Tip */}
                    <div className="space-y-1.5 border-t border-zinc-200/80 pt-5">
                      <div className="text-xs font-semibold text-zinc-950">
                        Senior Designer Tip
                      </div>
                      <p className="text-xs leading-relaxed text-zinc-600">
                        {activeProgramme.mentorTip}
                      </p>
                    </div>

                    {/* Common Pitfall */}
                    <div className="space-y-1">
                      <div className="text-xs font-semibold text-zinc-500">
                        When to switch apps
                      </div>
                      <p className="text-xs leading-relaxed text-zinc-500">
                        {activeProgramme.avoidUsingFor}
                      </p>
                    </div>
                  </div>

                  {/* Next Action Prompt */}
                  <div className="mt-6 flex items-center justify-between border-t border-zinc-200/80 pt-4">
                    <span className="text-xs text-zinc-500">Ready to test your eye?</span>
                    <button
                      type="button"
                      onClick={handleStartGame}
                      className="text-xs font-semibold text-zinc-950 underline underline-offset-4 hover:text-zinc-600 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Start Brief Game
                    </button>
                  </div>
                </motion.aside>
              </AnimatePresence>
            )}
          </div>
        </section>
      </main>

      {/* Subtle Editorial Marquee Ribbon */}
      <div className="relative overflow-hidden border-y border-zinc-200/80 bg-white/75 backdrop-blur-xl py-3.5">
        <div className="animate-marquee flex w-max items-center gap-10 text-xs font-medium text-zinc-500">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span key={idx} className="flex items-center gap-10 whitespace-nowrap">
              <span>{item}</span>
              <span aria-hidden="true" className="text-zinc-300">
                /
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Below-the-Fold Workflow Pipeline & Visual Inspiration Plates */}
      <WorkflowComparison activeId={activeId} onJumpToProgramme={handleJumpToProgramme} />

      {/* Clean Quiet Editorial Footer */}
      <footer className="border-t border-zinc-200/80 bg-white/80 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-4 px-6 py-8 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="font-display font-bold text-zinc-950">Atelier Blur</span>
            <span aria-hidden="true">·</span>
            <span>Interactive graphic design mentorship studio</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#stage" className="hover:text-zinc-950 transition-colors">
              Studio Stage
            </a>
            <a href="#workflow" className="hover:text-zinc-950 transition-colors">
              Workflow
            </a>
            <button
              type="button"
              onClick={handleStartGame}
              className="hover:text-zinc-950 transition-colors cursor-pointer"
            >
              Play Brief Game
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
