import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { AdobeProgramme } from '../data/adobeProgrammes';

interface AdobeIconButtonProps {
  programme: AdobeProgramme;
  isActive: boolean;
  isExplored?: boolean;
  isChallengeMode?: boolean;
  statusFeedback?: 'correct' | 'wrong' | null;
  onSelect: (programme: AdobeProgramme) => void;
}

export const AdobeIconTile: React.FC<{
  programme: AdobeProgramme;
  size?: 'sm' | 'md' | 'lg';
}> = ({ programme, size = 'md' }) => {
  const dimensions =
    size === 'sm'
      ? 'w-9 h-9 rounded-[10px] text-sm border-[1.5px]'
      : size === 'lg'
        ? 'w-14 h-14 rounded-[15px] text-xl border-2'
        : 'w-12 h-12 rounded-[13px] text-lg border-2';

  return (
    <div
      className={`relative flex items-center justify-center font-display font-bold tracking-tight select-none shrink-0 ${dimensions}`}
      style={{
        backgroundColor: programme.iconBg,
        color: programme.iconFg,
        borderColor: programme.iconBorder,
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.12)',
      }}
      aria-hidden="true"
    >
      {programme.code}
    </div>
  );
};

export const AdobeIconButton: React.FC<AdobeIconButtonProps> = ({
  programme,
  isActive,
  isExplored = false,
  isChallengeMode = false,
  statusFeedback = null,
  onSelect,
}) => {
  const feedbackRing =
    statusFeedback === 'correct'
      ? 'ring-2 ring-emerald-500 ring-offset-2 ring-offset-white'
      : statusFeedback === 'wrong'
        ? 'ring-2 ring-rose-500 ring-offset-2 ring-offset-white'
        : isActive
          ? 'ring-2 ring-zinc-950 ring-offset-2 ring-offset-white'
          : 'ring-1 ring-zinc-200/80 hover:ring-zinc-400';

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(programme)}
      whileHover={{ y: -4, scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      aria-pressed={isActive}
      aria-label={`${programme.name} — ${programme.discipline}`}
      className={`group relative flex flex-col items-center gap-2 px-3 py-2.5 rounded-2xl transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 ${
        isActive
          ? 'bg-white/95 shadow-[0_14px_34px_-10px_rgba(9,9,11,0.16),0_0_28px_rgba(255,255,255,1)]'
          : 'bg-white/55 hover:bg-white/90 shadow-[0_8px_24px_-12px_rgba(9,9,11,0.08)]'
      } backdrop-blur-2xl ${feedbackRing}`}
    >
      {/* White halo bloom behind active icon */}
      {isActive && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 -z-10 rounded-3xl bg-white/95 blur-xl"
        />
      )}

      <div className="relative">
        <AdobeIconTile programme={programme} size="md" />
        {isExplored && !isChallengeMode && (
          <span
            aria-label="Explored"
            className="absolute -top-1.5 -right-1.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-zinc-950 text-white shadow-sm"
          >
            <Check className="h-2.5 w-2.5 stroke-[3]" />
          </span>
        )}
      </div>

      <span className="text-[12px] font-medium tracking-tight text-zinc-900 whitespace-nowrap shrink-0">
        {programme.shortName}
      </span>
    </motion.button>
  );
};
