import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface WhiteBlurBackdropProps {
  blurIntensity: number; // 0 to 100
}

/**
 * Multi-layered atmospheric white blur environment inspired by the billowing white smoke
 * and stark Parisian gallery mist from the user's visual references.
 */
export const WhiteBlurBackdrop: React.FC<WhiteBlurBackdropProps> = ({ blurIntensity }) => {
  const opacityScale = 0.4 + (blurIntensity / 100) * 0.6;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-white"
    >
      {/* Subtle architectural luminance gradient under the white clouds */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 18% 20%, rgba(228, 232, 240, 0.55) 0%, rgba(255,255,255,0) 46%), radial-gradient(circle at 82% 24%, rgba(236, 236, 242, 0.6) 0%, rgba(255,255,255,0) 48%), radial-gradient(circle at 50% 88%, rgba(226, 232, 240, 0.5) 0%, rgba(255,255,255,0) 52%)',
        }}
      />

      {/* Drifting luminous white mist plumes */}
      <div
        className="animate-white-mist-a absolute -top-24 -left-24 h-[520px] w-[760px] rounded-full bg-white"
        style={{
          filter: `blur(${Math.round(52 + blurIntensity * 0.45)}px)`,
          opacity: opacityScale,
        }}
      />

      <div
        className="animate-white-mist-b absolute top-1/4 -right-28 h-[560px] w-[680px] rounded-full bg-white"
        style={{
          filter: `blur(${Math.round(64 + blurIntensity * 0.5)}px)`,
          opacity: opacityScale,
        }}
      />

      <div
        className="animate-white-mist-a absolute -bottom-32 left-1/4 h-[440px] w-[780px] rounded-full bg-white"
        style={{
          filter: `blur(${Math.round(58 + blurIntensity * 0.45)}px)`,
          opacity: opacityScale,
        }}
      />

      {/* Fine optical frosted haze sheet */}
      <div
        className="absolute inset-0 bg-white/35"
        style={{
          backdropFilter: `blur(${Math.round(8 + blurIntensity * 0.22)}px)`,
          WebkitBackdropFilter: `blur(${Math.round(8 + blurIntensity * 0.22)}px)`,
        }}
      />
    </div>
  );
};

/**
 * Optical white-blur wash veil that pulses softly when switching between Adobe programmes.
 */
export const WhiteBlurTransitionVeil: React.FC<{ triggerKey: string }> = ({ triggerKey }) => {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={triggerKey}
        aria-hidden="true"
        initial={{ opacity: 0.92, scale: 1.06 }}
        animate={{ opacity: 0, scale: 1 }}
        transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute inset-0 z-30 rounded-[26px] bg-white/90 backdrop-blur-3xl"
      />
    </AnimatePresence>
  );
};
