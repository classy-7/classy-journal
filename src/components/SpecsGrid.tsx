import React from "react";
import { X, Sliders, Shield, Zap, Gauge, Cpu, Layers } from "lucide-react";
import { LuxuryCar } from "../types/car";

interface SpecsGridProps {
  car: LuxuryCar;
  isOpen: boolean;
  onClose: () => void;
  onOpenReservation: () => void;
}

export const SpecsGrid: React.FC<SpecsGridProps> = ({
  car,
  isOpen,
  onClose,
  onOpenReservation
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-stone-900 border border-stone-800 rounded-3xl shadow-2xl p-6 sm:p-8 text-stone-100 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-stone-800 text-stone-400 hover:text-stone-100 hover:bg-stone-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <span className="text-xs font-mono font-bold tracking-widest text-amber-400 uppercase">
            AETERNA Technical Dossier
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-100 mt-1">
            {car.name}
          </h2>
          <p className="text-xs text-stone-400 mt-1 font-mono">{car.tagline}</p>
        </div>

        {/* Primary Specs Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="bg-stone-950 border border-stone-800 rounded-2xl p-3.5 text-center">
            <Gauge className="w-5 h-5 text-amber-400 mx-auto mb-1.5" />
            <span className="text-[10px] text-stone-400 block font-mono">0-100 km/h</span>
            <span className="text-sm font-bold font-mono text-stone-100">{car.acceleration}</span>
          </div>

          <div className="bg-stone-950 border border-stone-800 rounded-2xl p-3.5 text-center">
            <Zap className="w-5 h-5 text-amber-400 mx-auto mb-1.5" />
            <span className="text-[10px] text-stone-400 block font-mono">Peak Power</span>
            <span className="text-sm font-bold font-mono text-stone-100">{car.horsepower}</span>
          </div>

          <div className="bg-stone-950 border border-stone-800 rounded-2xl p-3.5 text-center">
            <Cpu className="w-5 h-5 text-amber-400 mx-auto mb-1.5" />
            <span className="text-[10px] text-stone-400 block font-mono">Top Velocity</span>
            <span className="text-sm font-bold font-mono text-stone-100">{car.topSpeed}</span>
          </div>

          <div className="bg-stone-950 border border-stone-800 rounded-2xl p-3.5 text-center">
            <Layers className="w-5 h-5 text-amber-400 mx-auto mb-1.5" />
            <span className="text-[10px] text-stone-400 block font-mono">Chassis Weight</span>
            <span className="text-sm font-bold font-mono text-stone-100">{car.weight}</span>
          </div>
        </div>

        {/* Overview Description */}
        <div className="bg-stone-950/70 border border-stone-800 rounded-2xl p-4 mb-6">
          <h4 className="text-xs font-mono font-bold text-amber-400 uppercase mb-1">
            Engineering Overview
          </h4>
          <p className="text-xs text-stone-300 leading-relaxed">
            {car.description}
          </p>
        </div>

        {/* Subsystems Breakdown List */}
        <div className="space-y-3 mb-6">
          <h4 className="text-xs font-mono font-bold text-stone-300 uppercase">
            3D Assembly Subsystem Blueprint
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {car.components.map((step) => (
              <div key={step.id} className="bg-stone-950 border border-stone-800/80 rounded-xl p-3">
                <span className="text-[10px] font-mono text-amber-400 font-bold block">
                  {step.title}
                </span>
                <p className="text-xs text-stone-300 font-medium mt-0.5">{step.subTitle}</p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {step.specs.map((s, idx) => (
                    <span key={idx} className="text-[9px] font-mono bg-stone-900 border border-stone-800 text-stone-400 px-1.5 py-0.5 rounded">
                      {s.label}: {s.value}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing & Reservation Footer */}
        <div className="flex items-center justify-between border-t border-stone-800 pt-4">
          <div>
            <span className="text-[10px] text-stone-400 font-mono block">Base Allocation Price</span>
            <span className="font-serif text-xl font-bold text-amber-400">{car.price}</span>
          </div>
          <button
            onClick={() => {
              onClose();
              onOpenReservation();
            }}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs uppercase tracking-wider shadow-lg shadow-amber-950/50"
          >
            Reserve Your Allocation
          </button>
        </div>
      </div>
    </div>
  );
};
