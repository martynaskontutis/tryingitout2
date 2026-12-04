import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  ADOBE_PROGRAMMES,
  AdobeProgramme,
  INSPIRATION_ASSETS,
  ProgrammeId,
} from '../data/adobeProgrammes';
import { AdobeIconTile } from './AdobeIcon';

interface WorkflowComparisonProps {
  activeId: ProgrammeId;
  onJumpToProgramme: (programme: AdobeProgramme) => void;
}

export const WorkflowComparison: React.FC<WorkflowComparisonProps> = ({
  activeId,
  onJumpToProgramme,
}) => {
  const ordered = [...ADOBE_PROGRAMMES].sort((a, b) => a.pipelineOrder - b.pipelineOrder);

  return (
    <section id="workflow" className="relative mx-auto max-w-[1320px] px-6 py-20">
      {/* Subtle White Blur Divider Haze */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 left-1/2 -z-10 h-44 w-[80%] -translate-x-1/2 rounded-full bg-white blur-[60px]"
      />

      {/* Editorial Section Header */}
      <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-zinc-200/80 pb-8">
        <div className="max-w-2xl space-y-2.5">
          <div className="text-xs text-zinc-500">
            Studio Workflow · From Raw Shoot to Final Film
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 text-balance">
            How real design studios chain all six Adobe programmes
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-zinc-600">
          Professionals rarely finish a campaign inside a single app. Click any step below to jump
          directly into its live animated canvas.
        </p>
      </div>

      {/* 6-Step Real Pipeline Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {ordered.map((prog) => {
          const isSelected = prog.id === activeId;
          return (
            <button
              key={prog.id}
              type="button"
              onClick={() => onJumpToProgramme(prog)}
              className={`group white-blur-panel flex flex-col justify-between gap-5 rounded-2xl border p-6 text-left transition-all cursor-pointer ${
                isSelected
                  ? 'border-zinc-950 shadow-[0_20px_50px_-18px_rgba(9,9,11,0.16)]'
                  : 'border-zinc-200/80 hover:border-zinc-400'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <AdobeIconTile programme={prog} size="sm" />
                    <div>
                      <div className="font-mono text-[11px] text-zinc-400 tabular-nums">
                        0{prog.pipelineOrder}. Stage
                      </div>
                      <div className="font-display text-lg font-bold tracking-tight text-zinc-950">
                        {prog.shortName}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-950" />
                </div>

                <p className="text-sm font-medium text-zinc-900">{prog.pipelineRole}</p>
                <p className="text-xs leading-relaxed text-zinc-600">{prog.tagline}</p>
              </div>

              <div className="flex items-center justify-between border-t border-zinc-200/70 pt-3.5 text-xs text-zinc-500">
                <span>{prog.engineType}</span>
                <span className="font-mono text-zinc-800">{prog.essentialShortcut.keys}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Curated Visual Moodboard Strip showcasing the 3 attached inspiration works */}
      <div id="inspiration" className="mt-20">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-xs text-zinc-500">Visual Moodboard · Studio Reference Plates</div>
            <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-zinc-950">
              Three reference aesthetics driving the live animations
            </h3>
          </div>
          <span className="text-xs text-zinc-500">Chiaroscuro · Flash Punk · Parisian Spatial Grid</span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              title: '01. Chiaroscuro Smoke Plate',
              apps: 'Photoshop · InDesign · Premiere',
              note: 'Volumetric white haze, layered masking, and classical lighting contrast.',
              src: INSPIRATION_ASSETS.angelsSmoke,
              jumpId: 'ps' as ProgrammeId,
            },
            {
              title: '02. Chrome Visor Flash Portrait',
              apps: 'Illustrator · Lightroom · Photoshop',
              note: 'Razor-sharp spiky silhouette for vector tracing and raw flash color grading.',
              src: INSPIRATION_ASSETS.punkCat,
              jumpId: 'ai' as ProgrammeId,
            },
            {
              title: '03. Stark-White 3D Gallery',
              apps: 'After Effects · InDesign · Premiere',
              note: 'Floating editorial planes, optical white depth-of-field, and Swiss spacing.',
              src: INSPIRATION_ASSETS.frenzyGallery,
              jumpId: 'ae' as ProgrammeId,
            },
          ].map((plate) => {
            const target = ADOBE_PROGRAMMES.find((p) => p.id === plate.jumpId)!;
            return (
              <div
                key={plate.title}
                onClick={() => onJumpToProgramme(target)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onJumpToProgramme(target);
                  }
                }}
                className="group white-blur-panel overflow-hidden rounded-2xl border border-zinc-200/80 transition-all hover:border-zinc-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100">
                  <img
                    src={plate.src}
                    alt={plate.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Feathered White Blur Overlay Edge */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white via-white/55 to-transparent" />
                </div>
                <div className="p-5 space-y-1.5">
                  <div className="text-xs text-zinc-500">{plate.apps}</div>
                  <div className="font-display text-lg font-bold tracking-tight text-zinc-950">
                    {plate.title}
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-600">{plate.note}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
