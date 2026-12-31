import { Calendar, Users } from "lucide-react";

interface BookingWidgetProps {
  restaurant: any;
  selectedDate: string;
  setSelectedDate: (date: string) => void;
  selectedGuests: string;
  setSelectedGuests: (guests: string) => void;
  selectedSlot: string;
  setSelectedSlot: (slot: string) => void;
  slotsAvailability: any[];
  loadingSlots: boolean;
  isAuthenticated: boolean;
  handleReserveClick: () => void;
}

export default function BookingWidget({
  restaurant,
  selectedDate,
  setSelectedDate,
  selectedGuests,
  setSelectedGuests,
  selectedSlot,
  setSelectedSlot,
  slotsAvailability,
  loadingSlots,
  isAuthenticated,
  handleReserveClick,
}: BookingWidgetProps) {
  if (!restaurant) {
    return null;
  }

  // Get current local date and time
  const now = new Date();
  const localToday = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");

  // Check whether selected date is today
  const isToday = selectedDate === localToday;

  // Use API availability or restaurant default slots
  const allSlots =
    slotsAvailability.length > 0
      ? slotsAvailability
      : (restaurant.availableSlots || []).map((s: string) => ({
          time: s,
          availableSeats: 20,
          isAvailable: true,
        }));

  // Filter out past reservation times for today
  const filteredSlots = allSlots.filter((slotInfo: any) => {
    if (!isToday) {
      return true;
    }

    const [slotHour, slotMinute] = slotInfo.time.split(":").map(Number);

    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();

    return (
      slotHour > currentHour ||
      (slotHour === currentHour && slotMinute > currentMinute)
    );
  });

  return (
    <div className="bg-white border border-outline-variant/20 p-6 rounded-md shadow-sm text-left">
      <h3 className="font-display text-lg font-medium text-primary mb-4 pb-3 border-b border-outline-variant/10">
        Book a Table
      </h3>

      <div className="space-y-4">
        {/* Guests count */}
        <div className="space-y-1">
          <label className="block text-[10px] font-medium text-black/55 tracking-wider uppercase">
            PARTY SIZE
          </label>

          <div className="relative">
            <Users className="absolute left-3 top-3 text-black/55" size={16} />

            <select
              value={selectedGuests}
              onChange={(event) => setSelectedGuests(event.target.value)}
              className="w-full bg-surface-container-low/30 pl-9 pr-3 py-2.5 text-xs border border-outline-variant/40 focus:border-secondary focus:outline-none rounded-md cursor-pointer"
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="4">4 Guests</option>
              <option value="6">6 Guests</option>
              <option value="8">8 Guests</option>
            </select>
          </div>
        </div>

        {/* Date */}
        <div className="space-y-1">
          <label className="block text-[10px] font-medium text-black/55 tracking-wider uppercase">
            DATE
          </label>

          <div className="relative">
            <Calendar
              className="absolute left-3 top-3 text-black/55"
              size={16}
            />

            <input
              type="date"
              value={selectedDate}
              onChange={(event) => setSelectedDate(event.target.value)}
              min={localToday}
              className="w-full bg-surface-container-low/30 pl-9 pr-3 py-2.5 text-xs border border-outline-variant/40 focus:border-secondary focus:outline-none rounded-md cursor-pointer"
            />
          </div>
        </div>

        {/* Time Slots Grid */}
        <div className="space-y-2 pt-2">
          <span className="block text-[10px] font-medium text-black/55 tracking-wider uppercase">
            AVAILABLE TIMES
          </span>

          <div className="grid grid-cols-3 gap-2">
            {loadingSlots ? (
              <div className="col-span-3 py-4 text-center flex justify-center">
                <div className="w-5 h-5 border-2 border-outline-variant/30 border-t-secondary rounded-full animate-spin"></div>
              </div>
            ) : filteredSlots.length > 0 ? (
              filteredSlots.map((slotInfo: any) => {
                const slot = slotInfo.time;
                const isSelected = selectedSlot === slot;

                const isFull =
                  !slotInfo.isAvailable ||
                  slotInfo.availableSeats < Number(selectedGuests);

                return (
                  <button
                    key={slot}
                    type="button"
                    disabled={isFull}
                    onClick={() => setSelectedSlot(slot)}
                    className={`py-2 px-1 text-center text-[10px] font-medium tracking-wider uppercase border transition-all rounded-sm ${
                      isSelected
                        ? "bg-secondary border-secondary text-white shadow-sm cursor-pointer"
                        : isFull
                          ? "bg-black/5 border-outline-variant/10 text-black/25 cursor-not-allowed opacity-50"
                          : "border-outline-variant/40 text-black/55 hover:border-primary hover:text-primary cursor-pointer"
                    }`}
                  >
                    {slot}

                    {isFull && (
                      <span className="block text-[8px] text-error uppercase mt-0.5">
                        Full
                      </span>
                    )}
                  </button>
                );
              })
            ) : (
              <p className="col-span-3 text-center text-xs text-black/50 py-4">
                No reservation times available.
              </p>
            )}
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handleReserveClick}
          className="w-full bg-primary hover:bg-secondary text-on-primary py-4 mt-6 text-xs font-medium tracking-widest uppercase transition-colors cursor-pointer"
        >
          {isAuthenticated ? "RESERVE NOW" : "LOGIN TO RESERVE"}
        </button>

        <p className="text-center text-[10px] text-black/55 mt-3 leading-relaxed">
          No reservation fee. Cancel for free up to 24 hours prior.
        </p>
      </div>
    </div>
  );
}
