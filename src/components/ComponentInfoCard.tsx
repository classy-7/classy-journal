import React from "react";
import { Cpu, Zap, Shield, ChevronRight, Activity, Wrench } from "lucide-react";
import { CarComponentStep } from "../types/car";

interface ComponentInfoCardProps {
  step: CarComponentStep;
  activeStepIndex: number;
  totalSteps: number;
}

export const ComponentInfoCard: React.FC<ComponentInfoCardProps> = ({
  step,
  activeStepIndex,
  totalSteps
}) => {
  return (
    <div className="fixed top-20 right-4 sm:right-8 z-30 w-[90%] sm:w-96 bg-stone-950/85 backdrop-blur-2xl border border-stone-800/90 rounded-2xl p-5 shadow-2xl shadow-stone-950/90 text-stone-100 transition-all duration-300">
      {/* Step Header Badge */}
      <div className="flex items-center justify-between mb-3 border-b border-stone-800/80 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="text-[11px] font-mono tracking-widest text-amber-400 uppercase font-semibold">
            Component Module 0{activeStepIndex + 1} / 0{totalSteps}
          </span>
        </div>
        <span className="text-[10px] font-mono text-stone-400 bg-stone-900 border border-stone-800 px-2 py-0.5 rounded-md">
          {step.assemblyPercentage}% Joined
        </span>
      </div>

      {/* Component Title & Subtitle */}
      <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-100 mb-1 leading-snug">
        {step.title}
      </h3>
      <p className="text-xs text-amber-500 font-mono mb-3 flex items-center gap-1">
        <Wrench className="w-3 h-3" />
        <span>{step.subTitle}</span>
      </p>

      {/* Technical Overview */}
      <p className="text-xs text-stone-300 leading-relaxed mb-4 bg-stone-900/60 border border-stone-800/60 rounded-xl p-3">
        {step.description}
      </p>

      {/* Material & Mechanical Highlights */}
      <div className="mb-4">
        <span className="text-[10px] font-mono uppercase tracking-widest text-stone-400 block mb-2 font-bold">
          Engineering Highlights:
        </span>
        <ul className="space-y-1.5">
          {step.highlights.map((item, idx) => (
            <li key={idx} className="text-xs text-stone-200 flex items-start gap-2">
              <ChevronRight className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Telemetry Benchmarks Grid */}
      <div className="grid grid-cols-2 gap-2 border-t border-stone-800/80 pt-3">
        {step.specs.map((spec, idx) => (
          <div key={idx} className="bg-stone-900/80 border border-stone-800 rounded-xl p-2.5">
            <span className="text-[10px] text-stone-400 block font-mono">
              {spec.label}
            </span>
            <span className="text-xs font-mono font-bold text-amber-300">
              {spec.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
