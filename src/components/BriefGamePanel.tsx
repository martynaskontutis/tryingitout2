import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import {
  ClientBrief,
  ProgrammeId,
  getProgrammeById,
} from '../data/adobeProgrammes';
import { AdobeIconTile } from './AdobeIcon';

interface BriefGamePanelProps {
  brief: ClientBrief;
  briefIndex: number;
  totalBriefs: number;
  score: number;
  streak: number;
  selectedAnswer: ProgrammeId | null;
  answerState: 'idle' | 'correct' | 'wrong';
  isFinished: boolean;
  onNextBrief: () => void;
  onRestart: () => void;
  onExitGame: () => void;
}

export const BriefGamePanel: React.FC<BriefGamePanelProps> = ({
  brief,
  briefIndex,
  totalBriefs,
  score,
  streak,
  selectedAnswer,
  answerState,
  isFinished,
  onNextBrief,
  onRestart,
  onExitGame,
}) => {
  if (isFinished) {
    const accuracy = Math.round((score / totalBriefs) * 100);
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="white-blur-panel flex h-full flex-col justify-between rounded-[26px] border border-zinc-200/80 p-7"
      >
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <span>Mentor Critique</span>
            <span aria-hidden="true">·</span>
            <span>Session Complete</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-950 text-balance">
            Studio Instinct Report
          </h2>
          <p className="text-sm leading-relaxed text-zinc-600">
            {accuracy >= 80
              ? 'You already think like an art director. You matched each visual brief to the right pixel, vector, grid, motion, or color engine without hesitation.'
              : 'Solid studio warmup. Keep exploring the animated stages to cement the boundary between raster compositing, vector paths, print grids, and motion rigs.'}
          </p>

          <div className="grid grid-cols-2 gap-4 pt-3 border-t border-zinc-200/80">
            <div>
              <div className="text-xs text-zinc-500">First-Try Matches</div>
              <div className="mt-1 font-display text-3xl font-bold text-zinc-950 tabular-nums">
                {score} / {totalBriefs}
              </div>
            </div>
            <div>
              <div className="text-xs text-zinc-500">Accuracy</div>
              <div className="mt-1 font-display text-3xl font-bold text-zinc-950 tabular-nums">
                {accuracy}%
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-4 w-4" />
            Play Again
          </button>
          <button
            type="button"
            onClick={onExitGame}
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 hover:border-zinc-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Return to Free Explore
          </button>
        </div>
      </motion.div>
    );
  }

  const pickedProgramme = selectedAnswer ? getProgrammeById(selectedAnswer) : null;
  const wrongFeedback =
    selectedAnswer && brief.wrongHints[selectedAnswer]
      ? brief.wrongHints[selectedAnswer]
      : brief.defaultWrongHint;

  return (
    <motion.div
      key={brief.id}
      initial={{ opacity: 0, filter: 'blur(10px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="white-blur-panel flex h-full flex-col justify-between rounded-[26px] border border-zinc-200/80 p-6 sm:p-7"
    >
      <div className="space-y-5">
        {/* Top Metadata Strip (Zero-Pill discipline) */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200/80 pb-4 text-xs text-zinc-500">
          <div className="flex items-center gap-2">
            <span className="font-mono font-medium text-zinc-950 tabular-nums">
              Brief {String(briefIndex + 1).padStart(2, '0')} / {String(totalBriefs).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span>{brief.client}</span>
          </div>
          <div className="flex items-center gap-2 font-mono tabular-nums">
            <span className="text-zinc-900 font-medium">Score {score}</span>
            <span aria-hidden="true">·</span>
            <span>Streak {streak}</span>
          </div>
        </div>

        {/* Client Brief Prompt */}
        <div className="space-y-2.5">
          <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 text-balance">
            {brief.projectTitle}
          </h2>
          <p className="text-[15px] leading-relaxed text-zinc-700">
            {brief.scenario}
          </p>
        </div>

        {/* Reference Visual Thumbnail */}
        <div className="overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-50">
          <div className="relative h-32 w-full overflow-hidden">
            <img
              src={brief.visualAsset}
              alt={brief.visualCaption}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white/90 via-white/30 to-transparent" />
          </div>
          <div className="px-3.5 py-2 text-xs text-zinc-600">{brief.visualCaption}</div>
        </div>

        {/* Dynamic Mentor Feedback Block */}
        {answerState === 'idle' && (
          <div className="rounded-xl border border-zinc-200/80 bg-white/80 p-4 text-sm text-zinc-700">
            <span className="font-semibold text-zinc-950">Your move:</span> Press the matching Adobe
            software icon below to unlock its live animation and prove your choice.
          </div>
        )}

        {answerState === 'wrong' && pickedProgramme && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl border border-rose-200 bg-rose-50/90 p-4 text-sm text-rose-950"
          >
            <div className="flex items-center gap-2 font-semibold text-rose-800">
              <XCircle className="h-4 w-4 shrink-0" />
              <span>Not {pickedProgramme.shortName} — Try another tool</span>
            </div>
            <p className="mt-1.5 leading-relaxed text-rose-900/90">{wrongFeedback}</p>
          </motion.div>
        )}

        {answerState === 'correct' && pickedProgramme && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl border border-emerald-200 bg-emerald-50/90 p-4 text-sm text-emerald-950"
          >
            <div className="flex items-center gap-2.5 font-semibold text-emerald-800">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>Correct — {pickedProgramme.name}</span>
            </div>
            <p className="mt-1.5 leading-relaxed text-emerald-900/90">{brief.successCritique}</p>
            <div className="mt-3 flex items-center gap-2 text-xs text-emerald-800">
              <AdobeIconTile programme={pickedProgramme} size="sm" />
              <span>Watch the live stage on the left to see {pickedProgramme.shortName} in action.</span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Action Footer */}
      <div className="mt-6 flex items-center justify-between gap-3 pt-4 border-t border-zinc-200/80">
        <button
          type="button"
          onClick={onExitGame}
          className="text-xs font-medium text-zinc-500 hover:text-zinc-950 transition-colors cursor-pointer"
        >
          Exit Game
        </button>

        {answerState === 'correct' && (
          <button
            type="button"
            onClick={onNextBrief}
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-medium text-white hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {briefIndex + 1 === totalBriefs ? 'View Studio Report' : 'Next Client Brief'}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </motion.div>
  );
};
