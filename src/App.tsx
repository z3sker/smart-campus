import { useState, useMemo } from 'react';
import {
  MapPin,
  Users,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  CalendarClock,
  Building2,
  Search,
} from 'lucide-react';
import { ROOMS, BOOKINGS } from './data';
import { checkAvailability, minutesToLabel, minutesToDuration } from './utils';
import { AvailabilityResult } from './types';

function App() {
  const [bookings] = useState(BOOKINGS);
  const [selectedRoomId, setSelectedRoomId] = useState(ROOMS[0].id);
  const [startInput, setStartInput] = useState('');
  const [endInput, setEndInput] = useState('');
  const [currentTime, setCurrentTime] = useState(540); // 9:00 AM default
  const [result, setResult] = useState<AvailabilityResult | null>(null);

  const selectedRoom = useMemo(() => ROOMS.find((r) => r.id === selectedRoomId)!, [selectedRoomId]);
  const roomBookings = useMemo(
    () => bookings.filter((b) => b.roomId === selectedRoomId).sort((a, b) => a.start - b.start),
    [bookings, selectedRoomId]
  );

  function handleCheck() {
    const start = parseInt(startInput, 10);
    const end = parseInt(endInput, 10);
    const res = checkAvailability(
      selectedRoomId,
      isNaN(start) ? -1 : start,
      isNaN(end) ? -1 : end,
      currentTime,
      bookings,
      selectedRoom.blocked
    );
    setResult(res);
  }

  function handleReset() {
    setStartInput('');
    setEndInput('');
    setResult(null);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 text-slate-800">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white shadow-md">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">Smart Campus</h1>
            <p className="text-xs text-slate-500">Room Availability Checker</p>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Room selection */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-6 mb-5">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">
            Select a Room
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {ROOMS.map((room) => {
              const active = room.id === selectedRoomId;
              return (
                <button
                  key={room.id}
                  onClick={() => {
                    setSelectedRoomId(room.id);
                    setResult(null);
                  }}
                  className={`text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                    active
                      ? 'border-blue-500 bg-blue-50 shadow-md'
                      : 'border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="font-semibold text-slate-800 text-sm">{room.name}</div>
                    {room.blocked ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-red-600 bg-red-100 px-2 py-0.5 rounded-full">
                        <AlertTriangle className="w-3 h-3" /> Blocked
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-green-600 bg-green-100 px-2 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3" /> Open
                      </span>
                    )}
                  </div>
                  <div className="mt-2 flex items-center gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> {room.building}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" /> {room.capacity}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Time inputs */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-6 mb-5">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">
            Check Availability
          </h2>

          <label className="block text-xs font-medium text-slate-600 mb-1">
            Current Time (minutes from midnight)
          </label>
          <input
            type="number"
            min={0}
            max={1440}
            value={currentTime}
            onChange={(e) => setCurrentTime(Math.max(0, Math.min(1440, parseInt(e.target.value || '0', 10))))}
            className="w-full mb-4 px-3 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g. 540 for 9:00 AM"
          />
          <p className="text-xs text-slate-400 -mt-2 mb-4">
            {minutesToLabel(currentTime)} — adjust to simulate the "now" time.
          </p>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Start (minutes)
              </label>
              <input
                type="number"
                min={0}
                max={1440}
                value={startInput}
                onChange={(e) => setStartInput(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g. 600"
              />
              {startInput && !isNaN(parseInt(startInput, 10)) && (
                <p className="mt-1 text-xs text-blue-600 font-medium">
                  {minutesToLabel(parseInt(startInput, 10))}
                </p>
              )}
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                End (minutes)
              </label>
              <input
                type="number"
                min={0}
                max={1440}
                value={endInput}
                onChange={(e) => setEndInput(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g. 660"
              />
              {endInput && !isNaN(parseInt(endInput, 10)) && (
                <p className="mt-1 text-xs text-blue-600 font-medium">
                  {minutesToLabel(parseInt(endInput, 10))}
                </p>
              )}
            </div>
          </div>

          {startInput && endInput && !isNaN(parseInt(startInput)) && !isNaN(parseInt(endInput)) && (
            <p className="mt-3 text-xs text-slate-500 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {minutesToLabel(parseInt(startInput, 10))} → {minutesToLabel(parseInt(endInput, 10))}{' '}
              ({minutesToDuration(parseInt(endInput, 10) - parseInt(startInput, 10))})
            </p>
          )}

          <div className="mt-4 flex gap-2">
            <button
              onClick={handleCheck}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-4 py-2.5 rounded-lg transition-colors shadow-sm"
            >
              <Search className="w-4 h-4" /> Check Availability
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-2.5 rounded-lg border border-slate-300 text-slate-600 font-medium text-sm hover:bg-slate-50 transition-colors"
            >
              Reset
            </button>
          </div>
        </section>

        {/* Result */}
        {result && (
          <section
            className={`rounded-2xl border-2 p-5 sm:p-6 mb-5 transition-all duration-300 ${
              result.available
                ? 'border-green-300 bg-green-50'
                : 'border-red-300 bg-red-50'
            }`}
          >
            <div className="flex items-start gap-3">
              {result.available ? (
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
              )}
              <div className="flex-1">
                <h3
                  className={`font-bold text-base ${
                    result.available ? 'text-green-700' : 'text-red-700'
                  }`}
                >
                  {result.available ? 'Available' : 'Unavailable'}
                </h3>
                <p className="text-sm text-slate-600 mt-0.5">{result.reason}</p>
                {result.conflictsWith && (
                  <div className="mt-3 p-3 rounded-lg bg-white/70 border border-slate-200">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
                      Conflicting Booking
                    </p>
                    <p className="text-sm text-slate-700">
                      <CalendarClock className="w-4 h-4 inline mr-1.5 -mt-0.5 text-slate-400" />
                      {minutesToLabel(result.conflictsWith.start)} →{' '}
                      {minutesToLabel(result.conflictsWith.end)} —{' '}
                      <span className="font-medium">{result.conflictsWith.bookedBy}</span>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Existing bookings for selected room */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-6">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">
            Existing Bookings — {selectedRoom.name}
          </h2>
          {roomBookings.length === 0 ? (
            <p className="text-sm text-slate-400 italic">No existing bookings for this room.</p>
          ) : (
            <ul className="space-y-2">
              {roomBookings.map((b) => (
                <li
                  key={b.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-100"
                >
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                    <CalendarClock className="w-4 h-4 text-blue-500" />
                    <span className="font-medium">
                      {minutesToLabel(b.start)} – {minutesToLabel(b.end)}
                    </span>
                  </div>
                  <span className="text-xs text-slate-500">{b.bookedBy}</span>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-4 text-xs text-slate-400 border-t border-slate-100 pt-3">
            Prototype only — checks availability, does not save or confirm bookings.
          </p>
        </section>
      </main>
    </div>
  );
}

export default App;
