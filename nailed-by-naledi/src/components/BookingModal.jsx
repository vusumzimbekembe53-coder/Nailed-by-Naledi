import { useState, useEffect } from "react";
import { X, Calendar, CheckCircle2 } from "lucide-react";
import { SERVICES, TIME_SLOTS } from "../data/studioData";

export default function BookingModal({ isOpen, onClose, initialService }) {
  const [selectedServiceId, setSelectedServiceId] = useState(SERVICES[0].id);
  const [date, setDate] = useState("");
  const [time, setTime] = useState(TIME_SLOTS[0]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) {
      setSelectedServiceId(initialService.id);
    }
    setSubmitted(false);
  }, [initialService, isOpen]);

  if (!isOpen) return null;

  const selectedService =
    SERVICES.find((s) => s.id === Number(selectedServiceId)) || SERVICES[0];
  const deposit = Math.round(selectedService.price * 0.3);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/50 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-cream p-6 shadow-2xl sm:p-8">
        <button
          onClick={onClose}
          aria-label="Close booking modal"
          className="absolute right-5 top-5 rounded-full p-2 text-espresso/60 transition hover:bg-blush hover:text-espresso"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-rose" />
            <h3 className="mt-4 font-serif text-3xl font-semibold text-espresso">
              Appointment Requested
            </h3>
            <p className="mt-2 text-sm text-espresso/75">
              Thank you, <span className="font-semibold">{name}</span>. Your{" "}
              <span className="font-semibold">{selectedService.name}</span> on{" "}
              <span className="font-semibold">{date}</span> at{" "}
              <span className="font-semibold">{time}</span> is held.
            </p>
            <p className="mt-4 rounded-xl bg-blush px-4 py-3 text-sm text-espresso">
              30% Deposit due to confirm: <strong>R{deposit}</strong>
            </p>
            <button
              onClick={onClose}
              className="mt-6 rounded-full bg-espresso px-6 py-2.5 text-sm font-medium text-cream transition hover:bg-rose"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose">
                Reserve Your Seat
              </p>
              <h3 className="mt-1 font-serif text-3xl font-semibold text-espresso">
                Book with Naledi
              </h3>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-espresso/80">
                Service
              </label>
              <select
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(e.target.value)}
                className="w-full rounded-xl border border-espresso/15 bg-white px-4 py-2.5 text-sm outline-none focus:border-rose"
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} — R{s.price} ({s.duration})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-espresso/80">
                  Date
                </label>
                <div className="relative">
                  <Calendar className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-espresso/40" />
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl border border-espresso/15 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-rose"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-espresso/80">
                  Time Slot
                </label>
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full rounded-xl border border-espresso/15 bg-white px-4 py-2.5 text-sm outline-none focus:border-rose"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-espresso/80">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Thandi Mokoena"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-espresso/15 bg-white px-4 py-2.5 text-sm outline-none focus:border-rose"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-espresso/80">
                  WhatsApp / Phone
                </label>
                <input
                  type="tel"
                  required
                  placeholder="071 234 5678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-espresso/15 bg-white px-4 py-2.5 text-sm outline-none focus:border-rose"
                />
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-blush/80 px-4 py-3 text-sm">
              <span className="text-espresso/80">
                Total: <strong>R{selectedService.price}</strong>
              </span>
              <span className="font-semibold text-rose">
                30% Deposit: R{deposit}
              </span>
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-espresso py-3 text-sm font-medium text-cream transition hover:bg-rose"
            >
              Confirm Booking Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}