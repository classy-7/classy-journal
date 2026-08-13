import React from "react";
import { Zap, Palette, Eye, ShieldAlert, Sparkles, Sun, Flame, RotateCw } from "lucide-react";
import { LuxuryCar, CarColorOption } from "../types/car";
import { carAudio } from "../services/audioSynth";

interface AssembledControlsProps {
  car: LuxuryCar;
  selectedColor: CarColorOption;
  onSelectColor: (color: CarColorOption) => void;
  isWireframe: boolean;
  onToggleWireframe: () => void;
  isHeadlightsOn: boolean;
  onToggleHeadlights: () => void;
  isDoorsOpen: boolean;
  onToggleDoors: () => void;
  isAutoRotate: boolean;
  onToggleAutoRotate: () => void;
}

export const AssembledControls: React.FC<AssembledControlsProps> = ({
  car,
  selectedColor,
  onSelectColor,
  isWireframe,
  onToggleWireframe,
  isHeadlightsOn,
  onToggleHeadlights,
  isDoorsOpen,
  onToggleDoors,
  isAutoRotate,
  onToggleAutoRotate
}) => {
  const handleEngineRev = () => {
    carAudio.playEngineRev(car.category);
  };

  return (
    <div className="fixed top-20 left-4 sm:left-8 z-30 w-72 bg-stone-950/85 backdrop-blur-2xl border border-stone-800/90 rounded-2xl p-4 shadow-2xl text-stone-100 transition-all">
      {/* Title */}
      <div className="flex items-center justify-between mb-3 border-b border-stone-800 pb-2">
        <span className="text-xs font-mono font-bold tracking-widest text-amber-400 uppercase flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Showroom Atelier</span>
        </span>
        <button
          onClick={onToggleAutoRotate}
          title="Toggle 3D Orbit Auto Rotation"
          className={`p-1 rounded-lg border text-[10px] font-mono flex items-center gap-1 transition-colors ${
            isAutoRotate
              ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
              : "bg-stone-900 text-stone-400 border-stone-800"
          }`}
        >
          <RotateCw className={`w-3 h-3 ${isAutoRotate ? "animate-spin" : ""}`} />
          <span>Orbit</span>
        </button>
      </div>

      {/* Engine Rev / Ignition Sound Synthesizer CTA */}
      <button
        onClick={handleEngineRev}
        className="w-full mb-4 py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-stone-950 font-extrabold text-xs tracking-wider uppercase shadow-md shadow-amber-950/40 flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02] active:scale-95"
      >
        <Flame className="w-4 h-4 text-stone-950 fill-stone-950" />
        <span>
          {car.category === "Pure Electric" ? "Electrify Motor Sound" : "Rev V12 Ignition"}
        </span>
      </button>

      {/* Color Paint Palette Customizer */}
      <div className="mb-4">
        <label className="text-[10px] font-mono uppercase tracking-widest text-stone-400 block mb-2 font-bold flex items-center justify-between">
          <span className="flex items-center gap-1">
            <Palette className="w-3 h-3 text-amber-400" />
            <span>Exterior Finish:</span>
          </span>
          <span className="text-amber-300 capitalize">{selectedColor.name}</span>
        </label>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {car.availableColors.map((col) => {
            const isSelected = col.id === selectedColor.id;
            return (
              <button
                key={col.id}
                onClick={() => {
                  onSelectColor(col);
                  carAudio.playDoorClick();
                }}
                title={`${col.name} (${col.finish})`}
                className={`w-7 h-7 rounded-full transition-all relative border shrink-0 ${
                  isSelected
                    ? "ring-2 ring-amber-400 ring-offset-2 ring-offset-stone-950 scale-110 border-amber-300"
                    : "border-stone-700 hover:scale-105 opacity-80 hover:opacity-100"
                }`}
                style={{ backgroundColor: col.hex }}
              >
                {isSelected && (
                  <span className="absolute inset-0 m-auto w-1.5 h-1.5 rounded-full bg-amber-400 shadow-glow" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Feature Toggles Grid */}
      <div className="grid grid-cols-3 gap-1.5 pt-1 border-t border-stone-800">
        {/* Headlights Toggle */}
        <button
          onClick={() => {
            onToggleHeadlights();
            carAudio.playDoorClick();
          }}
          className={`p-2 rounded-xl text-center border transition-all ${
            isHeadlightsOn
              ? "bg-amber-950/60 border-amber-500 text-amber-300"
              : "bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200"
          }`}
        >
          <Sun className="w-4 h-4 mx-auto mb-1 text-amber-400" />
          <span className="text-[10px] font-semibold block leading-none">Laser Beam</span>
        </button>

        {/* Dihedral Doors Toggle */}
        <button
          onClick={() => {
            onToggleDoors();
            carAudio.playDoorClick();
          }}
          className={`p-2 rounded-xl text-center border transition-all ${
            isDoorsOpen
              ? "bg-amber-950/60 border-amber-500 text-amber-300"
              : "bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200"
          }`}
        >
          <Zap className="w-4 h-4 mx-auto mb-1 text-amber-400" />
          <span className="text-[10px] font-semibold block leading-none">Gull Doors</span>
        </button>

        {/* Wireframe X-Ray Mode Toggle */}
        <button
          onClick={() => {
            onToggleWireframe();
            carAudio.playDoorClick();
          }}
          className={`p-2 rounded-xl text-center border transition-all ${
            isWireframe
              ? "bg-amber-950/60 border-amber-500 text-amber-300"
              : "bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200"
          }`}
        >
          <Eye className="w-4 h-4 mx-auto mb-1 text-amber-400" />
          <span className="text-[10px] font-semibold block leading-none">X-Ray Mode</span>
        </button>
      </div>
    </div>
  );
};
