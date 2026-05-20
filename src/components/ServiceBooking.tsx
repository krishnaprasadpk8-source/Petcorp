import { useState, FormEvent } from "react";
import { CalendarRange, ShieldAlert, Sparkles, Send, CheckCircle2 } from "lucide-react";
import { Reservation } from "../types";

interface ServiceBookingProps {
  onAddBooking: (booking: Omit<Reservation, "id" | "status">) => void;
  bookingsList: Reservation[];
}

export default function ServiceBooking({ onAddBooking, bookingsList }: ServiceBookingProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [serviceType, setServiceType] = useState<Reservation["serviceType"]>("custom-aquarium");
  const [preferredDate, setPreferredDate] = useState("");
  const [sizeSpecification, setSizeSpecification] = useState("3 Feet standard");
  const [notes, setNotes] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  // Dynamic estimate generator
  let basePriceRange = "";
  if (serviceType === "custom-aquarium") {
    basePriceRange = "Starts from ₹15,000 depending on hardscape selections";
  } else if (serviceType === "aquarium-maint") {
    basePriceRange = "₹3,500 / month (Includes 4 deep cleaning rounds & filters care)";
  } else if (serviceType === "pet-boarding") {
    basePriceRange = "₹850 / day (With premium AC suites & continuous vet presence)";
  } else {
    basePriceRange = "₹1,200 standard consultation (Showroom & online formats)";
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !preferredDate) {
      alert("Please provide Name, Phone Number, and Date to schedule your reservation.");
      return;
    }

    onAddBooking({
      name,
      phone,
      email,
      serviceType,
      preferredDate,
      sizeSpecification,
      notes,
    });

    setIsSuccess(true);
    // Reset fields
    setName("");
    setPhone("");
    setEmail("");
    setPreferredDate("");
    setNotes("");
    
    setTimeout(() => {
      setIsSuccess(false);
    }, 5000);
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-md" id="service-booking-module">
      <div className="border-b border-gray-100 pb-4 mb-6">
        <span className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-widest text-[#0B4F6C]">
          <CalendarRange className="h-4.5 w-4.5 text-[#FF6B35]" />
          Service Scheduling Terminal
        </span>
        <h2 className="font-serif text-xl font-bold text-gray-900 mt-1">
          Aquarium Installation & Premium Pet Care
        </h2>
        <p className="text-xs text-gray-500 mt-0.5">
          Schedule our trained aquarists and veterinarian-assisted boarding specialists to visit or reserve spaces.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Booking Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">Contact Full Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Rahul Hegde"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold focus:border-[#0B4F6C]"
                id="booking-name-input"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">WhatsApp / Phone *</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91-9876543210"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold focus:border-[#0B4F6C]"
                id="booking-phone-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="rahul@example.com"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold focus:border-[#0B4F6C]"
                id="booking-email-input"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">Preferred Date *</label>
              <input
                type="date"
                required
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold focus:border-[#0B4F6C]"
                id="booking-date-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">Select Premium Care Service</label>
              <select
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value as any)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold bg-white focus:border-[#0B4F6C]"
                id="booking-service-dropdown"
              >
                <option value="custom-aquarium">Custom Aquarium Setup & Design</option>
                <option value="aquarium-maint">Monthly Contract Maintenance</option>
                <option value="pet-boarding">Premium Pet Boarding (Suites)</option>
                <option value="expert-consultation">Expert Aquascaping Vet Advice</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">Size / Dimension Constraint</label>
              <input
                type="text"
                value={sizeSpecification}
                onChange={(e) => setSizeSpecification(e.target.value)}
                placeholder="e.g., 3 Feet tank, Double-coated Golden Retriever"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold focus:border-[#0B4F6C]"
                id="booking-size-input"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">Consultation Notes / Space Measurements</label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Provide measurements of the room wall space, preferred biological themes (Nature Style, Iwagumi), or character behaviors for boarding..."
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold focus:border-[#0B4F6C]"
              id="booking-notes-input"
            ></textarea>
          </div>

          {/* Dynamic Budget Indicator */}
          <div className="rounded-xl bg-orange-50 border border-orange-100 p-3 flex justify-between gap-3 text-xs text-[#FF6B35]">
            <span className="font-extrabold">Dynamic Tariff Estimate:</span>
            <span className="font-bold shrink-0">{basePriceRange}</span>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B4F6C] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#073c52]"
            id="book-submit-btn"
          >
            <Send className="h-4 w-4" />
            <span>Schedule Appointment</span>
          </button>

          {isSuccess && (
            <div className="p-3.5 bg-emerald-50 border border-emerald-100 text-[#0B4F6C] rounded-lg text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600 shrink-0" />
              <span>Sweet! Appointment Scheduled. Our Bangalore showroom advisor will contact you on WhatsApp to seal details.</span>
            </div>
          )}

        </form>

        {/* Existing Bookings Log Panel */}
        <div className="lg:col-span-5 bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Current Scheduling History</p>
          
          {bookingsList.length === 0 ? (
            <div className="text-center py-10 text-gray-400 font-medium">
              <ShieldAlert className="h-10 w-10 mx-auto text-gray-300 mb-2" />
              No active reservations made in this turn session. Try scheduling!
            </div>
          ) : (
            <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
              {bookingsList.map((bk) => (
                <div key={bk.id} className="bg-white rounded-xl border border-slate-200 p-3.5 shadow-sm text-xs">
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center rounded bg-slate-100 px-2 py-0.5 font-bold uppercase tracking-wider text-[#0B4F6C] uppercase text-[9px]">
                      {bk.serviceType.replace("-", " ")}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded bg-orange-50 px-2 py-0.5 text-[9px] font-extrabold text-[#FF6B35] tracking-wide">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B35]"></span>
                      PENDING CONFIRMATION
                    </span>
                  </div>
                  
                  <div className="space-y-1 font-semibold text-gray-600 mt-2">
                    <div className="text-[#0B4F6C] font-extrabold text-sm">{bk.name}</div>
                    <div><span className="text-gray-400 text-[10px] uppercase">Phone:</span> {bk.phone}</div>
                    <div><span className="text-gray-400 text-[10px] uppercase">Scheduled:</span> {bk.preferredDate}</div>
                    {bk.sizeSpecification && (
                      <div><span className="text-gray-400 text-[10px] uppercase">Constraint:</span> {bk.sizeSpecification}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="border-t border-slate-200 pt-3 text-[10px] text-gray-400 leading-snug">
            💡 Our specialists handle deep cleaning operations with safe materials, minimizing noise or chemicals in homes. Vets on duty for pet boarding are fully licensed under Karnataka regulatory parameters.
          </div>
        </div>

      </div>
    </div>
  );
}
