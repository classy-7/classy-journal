import React from "react";
import { Play, Pause, ChevronRight, RotateCcw, CheckCircle2 } from "lucide-react";
import { CarComponentStep } from "../types/car";

interface ScrollAssemblyProgressProps {
  steps: CarComponentStep[];
  activeStepIndex: number;
  scrollProgress: number; // 0.0 to 1.0
  isAutoAnimating: boolean;
  onToggleAutoAnimate: () => void;
  onSelectStep: (index: number) => void;
  onResetToBlueprint: () => void;
}

export const ScrollAssemblyProgress: React.FC<ScrollAssemblyProgressProps> = ({
  steps,
  activeStepIndex,
  scrollProgress,
  isAutoAnimating,
  onToggleAutoAnimate,
  onSelectStep,
  onResetToBlueprint
}) => {
  const percentage = Math.round(scrollProgress * 100);

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 w-[95%] max-w-4xl bg-stone-950/90 backdrop-blur-2xl border border-stone-800/90 rounded-2xl p-4 shadow-2xl shadow-stone-950/80 text-stone-100">
      {/* Top Status & Controls Bar */}
      <div className="flex items-center justify-between mb-3 text-xs">
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleAutoAnimate}
            className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-all shadow-md ${
              isAutoAnimating
                ? "bg-amber-500 text-stone-950 shadow-amber-500/20"
                : "bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700"
            }`}
          >
            {isAutoAnimating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isAutoAnimating ? "Pause Assembly" : "Auto Assemble"}</span>
          </button>

          <button
            onClick={onResetToBlueprint}
            title="Reset to Disassembled Exploded View"
            className="p-1.5 rounded-xl bg-stone-900 border border-stone-800 hover:bg-stone-800 text-stone-400 hover:text-stone-100 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Assembly Completed Percentage Badge */}
        <div className="flex items-center gap-2">
          <span className="text-stone-400 font-mono text-[11px]">Assembly State:</span>
          <span className="font-mono font-bold text-amber-400 bg-amber-950/50 border border-amber-800/60 px-2.5 py-0.5 rounded-md">
            {percentage}% Joined
          </span>
        </div>
      </div>

      {/* Progress Bar Track */}
      <div className="relative w-full h-2.5 bg-stone-900 border border-stone-800 rounded-full overflow-hidden mb-3">
        <div
          className="h-full bg-gradient-to-r from-amber-600 via-amber-400 to-emerald-400 transition-all duration-300 rounded-full shadow-lg shadow-amber-500/30"
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Interactive Step Markers */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
        {steps.map((step, idx) => {
          const isActive = idx === activeStepIndex;
          const isCompleted = idx < activeStepIndex || (idx === steps.length - 1 && percentage === 100);

          return (
            <button
              key={step.id}
              onClick={() => onSelectStep(idx)}
              className={`p-2 rounded-xl text-left transition-all border ${
                isActive
                  ? "bg-amber-950/60 border-amber-500 text-amber-300 shadow-md shadow-amber-950/50"
                  : isCompleted
                  ? "bg-stone-900/80 border-stone-800 text-stone-300 hover:border-stone-700"
                  : "bg-stone-900/40 border-stone-900 text-stone-500 hover:text-stone-400"
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-mono mb-0.5">
                <span className={isActive ? "text-amber-400 font-bold" : "text-stone-400"}>
                  0{idx + 1}
                </span>
                {isCompleted ? (
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                ) : (
                  <ChevronRight className="w-3 h-3 text-stone-600" />
                )}
              </div>
              <p className="text-[11px] font-semibold truncate leading-tight">
                {step.title.split(". ")[1] || step.title}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
