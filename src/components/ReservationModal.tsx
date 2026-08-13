import React, { useState } from "react";
import { X, ShieldCheck, CheckCircle2, FileText, Sparkles, Send } from "lucide-react";
import { LuxuryCar, CarColorOption, ReservationDetails } from "../types/car";

interface ReservationModalProps {
  car: LuxuryCar;
  selectedColor: CarColorOption;
  isOpen: boolean;
  onClose: () => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({
  car,
  selectedColor,
  isOpen,
  onClose
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<Partial<ReservationDetails>>({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    deliveryYear: "2027",
    preferredContactMethod: "Concierge Visit",
    specialRequests: ""
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleDownloadDossier = () => {
    const textContent = `
AETERNA AUTOMOBILI ATELIER
===============================================
OFFICIAL ALLOCATION CONFIGURATION SUMMARY
-----------------------------------------------
Model: ${car.name} (${car.category})
Base Allocation Price: ${car.price}
Selected Exterior Finish: ${selectedColor.name} (${selectedColor.finish.toUpperCase()})
Accent Trim: ${selectedColor.accentHex}

PERFORMANCE SPECIFICATIONS:
- Acceleration: ${car.acceleration}
- Top Speed: ${car.topSpeed}
- Power Output: ${car.horsepower}
- Peak Torque: ${car.torque}
- Structural Mass: ${car.weight}

CLIENT RESERVATION RECORD:
- Name: ${formData.fullName || "Valued Client"}
- Email: ${formData.email || "Pending"}
- Phone: ${formData.phone || "Pending"}
- Target Delivery Year: ${formData.deliveryYear}
- Preferred Concierge Contact: ${formData.preferredContactMethod}

Special Tailoring Notes: ${formData.specialRequests || "None"}
===============================================
Thank you for entrusting AETERNA Automobili.
`;

    const blob = new Blob([textContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Aeterna_${car.id}_Configuration_Dossier.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-stone-900 border border-stone-800 rounded-3xl shadow-2xl p-6 sm:p-8 text-stone-100 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-stone-800 text-stone-400 hover:text-stone-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="mb-6">
              <span className="text-xs font-mono font-bold tracking-widest text-amber-400 uppercase flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Atelier Concierge Reservation</span>
              </span>
              <h2 className="font-serif text-2xl font-bold text-stone-100 mt-1">
                Configure & Reserve Your Allocation
              </h2>
              <p className="text-xs text-stone-400 mt-1">
                Secure your production slot for the <span className="text-amber-400 font-semibold">{car.name}</span> in <span className="text-amber-400 font-semibold">{selectedColor.name}</span> finish.
              </p>
            </div>

            {/* Selected Vehicle Card Summary */}
            <div className="bg-stone-950 border border-stone-800 rounded-2xl p-4 mb-6 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-stone-400 uppercase block">Selected Vehicle</span>
                <span className="text-sm font-bold text-stone-100 font-serif">{car.name}</span>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className="w-3 h-3 rounded-full border border-stone-700"
                    style={{ backgroundColor: selectedColor.hex }}
                  />
                  <span className="text-xs text-amber-400 font-mono">{selectedColor.name}</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-mono text-stone-400 uppercase block">Est. Allocation Price</span>
                <span className="text-lg font-serif font-bold text-amber-400">{car.price}</span>
              </div>
            </div>

            {/* Reservation Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-mono text-stone-300 block mb-1">Full Name *</label>
                  <input
                    required
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Lord / Lady / Dr. Sterling"
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-stone-300 block mb-1">Email Address *</label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="client@aeterna.com"
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-mono text-stone-300 block mb-1">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 019-2831"
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-stone-300 block mb-1">Target Delivery Year</label>
                  <select
                    value={formData.deliveryYear}
                    onChange={(e) => setFormData({ ...formData, deliveryYear: e.target.value })}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                  >
                    <option value="2026">Q4 2026 Production Priority</option>
                    <option value="2027">Q2 2027 Standard Batch</option>
                    <option value="2028">2028 Custom Bespoke</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-mono text-stone-300 block mb-1">Preferred Contact Method</label>
                <div className="grid grid-cols-3 gap-2">
                  {(["Concierge Visit", "Phone", "Email"] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setFormData({ ...formData, preferredContactMethod: method })}
                      className={`py-2 px-2 rounded-xl text-xs font-mono border transition-all ${
                        formData.preferredContactMethod === method
                          ? "bg-amber-950/60 border-amber-500 text-amber-300 font-bold"
                          : "bg-stone-950 border-stone-800 text-stone-400 hover:text-stone-200"
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-mono text-stone-300 block mb-1">Special Tailoring Requests</label>
                <textarea
                  rows={2}
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  placeholder="Custom leather stitching, personalized treadplate engraving..."
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl p-3 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="pt-3 border-t border-stone-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs uppercase tracking-wider shadow-lg shadow-amber-950/50 flex items-center gap-2"
                >
                  <Send className="w-4 h-4 text-stone-950" />
                  <span>Submit Reservation</span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Confirmation State */
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-emerald-950 border border-emerald-800 text-emerald-400 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="font-serif text-2xl font-bold text-stone-100 mb-2">
              Allocation Reservation Confirmed
            </h3>
            <p className="text-xs text-stone-300 max-w-md mx-auto mb-6 leading-relaxed">
              Your production slot for the <span className="text-amber-400 font-bold">{car.name}</span> ({selectedColor.name}) has been securely logged with our Atelier Concierge team.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={handleDownloadDossier}
                className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-amber-400 border border-stone-700 text-xs font-semibold flex items-center gap-2"
              >
                <FileText className="w-4 h-4 text-amber-400" />
                <span>Download Configuration Receipt</span>
              </button>

              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs uppercase tracking-wider hover:bg-amber-400"
              >
                Return to Showcase
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
