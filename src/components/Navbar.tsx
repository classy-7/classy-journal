import React from "react";
import { Volume2, VolumeX, ShieldCheck, Sparkles, SlidersHorizontal, Car } from "lucide-react";
import { LuxuryCar } from "../types/car";

interface NavbarProps {
  cars: LuxuryCar[];
  selectedCar: LuxuryCar;
  onSelectCar: (car: LuxuryCar) => void;
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenReservation: () => void;
  onOpenSpecsModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cars,
  selectedCar,
  onSelectCar,
  isMuted,
  onToggleMute,
  onOpenReservation,
  onOpenSpecsModal
}) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-stone-950/80 backdrop-blur-xl border-b border-stone-800/80 px-4 sm:px-8 py-3.5 flex items-center justify-between">
      {/* Brand Logo */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-amber-600 to-amber-700 p-0.5 flex items-center justify-center shadow-lg shadow-amber-950/40">
          <div className="w-full h-full bg-stone-950 rounded-[10px] flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-amber-400" />
          </div>
        </div>
        <div>
          <span className="font-serif text-lg font-bold tracking-widest text-stone-100 uppercase">
            AETERNA
          </span>
          <span className="hidden sm:inline-block text-[10px] uppercase font-mono tracking-widest text-amber-500/80 ml-2 border-l border-stone-800 pl-2">
            Automobili Atelier
          </span>
        </div>
      </div>

      {/* Vehicle Model Selector Pills */}
      <div className="hidden md:flex items-center gap-1.5 bg-stone-900/90 border border-stone-800 rounded-full p-1 shadow-inner">
        {cars.map((c) => {
          const isSelected = c.id === selectedCar.id;
          return (
            <button
              key={c.id}
              onClick={() => onSelectCar(c)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 flex items-center gap-1.5 ${
                isSelected
                  ? "bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20 font-bold scale-105"
                  : "text-stone-400 hover:text-stone-200 hover:bg-stone-800/60"
              }`}
            >
              <Car className="w-3.5 h-3.5" />
              <span>{c.name}</span>
            </button>
          );
        })}
      </div>

      {/* Right Controls & CTA */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Mobile Car Selector Dropdown */}
        <div className="md:hidden">
          <select
            value={selectedCar.id}
            onChange={(e) => {
              const found = cars.find((c) => c.id === e.target.value);
              if (found) onSelectCar(found);
            }}
            className="bg-stone-900 border border-stone-800 text-amber-400 text-xs font-semibold rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-amber-500"
          >
            {cars.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {/* Audio Mute Toggle */}
        <button
          onClick={onToggleMute}
          title={isMuted ? "Unmute Engine Audio" : "Mute Engine Audio"}
          className="p-2 rounded-xl bg-stone-900/90 border border-stone-800 text-stone-300 hover:text-amber-400 hover:border-amber-500/50 transition-colors"
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-amber-400" />}
        </button>

        {/* Full Specifications Modal Button */}
        <button
          onClick={onOpenSpecsModal}
          className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-stone-900 border border-stone-800 text-stone-300 hover:text-stone-100 hover:border-stone-700 text-xs font-medium transition-colors"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400" />
          <span>Full Specs</span>
        </button>

        {/* Reserve / Order Concierge CTA */}
        <button
          onClick={onOpenReservation}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-stone-950 font-bold text-xs tracking-wider uppercase shadow-lg shadow-amber-950/50 flex items-center gap-1.5 transition-all transform hover:scale-105 active:scale-95"
        >
          <ShieldCheck className="w-4 h-4 text-stone-950" />
          <span>Configure & Reserve</span>
        </button>
      </div>
    </header>
  );
};
