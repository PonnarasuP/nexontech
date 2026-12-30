import { useMemo, useState } from 'react';
import { Calendar, Clock, MessageCircle } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

const TIME_WINDOWS = [
  '10:00 AM – 11:00 AM IST',
  '12:00 PM – 01:00 PM IST',
  '03:00 PM – 04:00 PM IST',
  '05:00 PM – 06:00 PM IST',
];

const DEMO_TOPICS = [
  'Embedded SW Automation Testing',
  'HIL / SIL Test Framework',
  'Excel & Tally Automation',
  'GST Billing / Supermarket POS',
  'Stock Trading Automation',
  'Custom SSI / MSME Software',
];

function getNextBusinessDays(count: number) {
  const days: { value: string; weekday: string; label: string }[] = [];
  const cursor = new Date();
  cursor.setHours(12, 0, 0, 0);

  while (days.length < count) {
    cursor.setDate(cursor.getDate() + 1);
    if (cursor.getDay() === 0) continue; // skip Sundays
    const weekday = cursor.toLocaleDateString('en-IN', { weekday: 'short' });
    const label = cursor.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
    });
    const full = cursor.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    days.push({ value: full, weekday, label });
  }
  return days;
}

export function DemoSlotPicker() {
  const businessDays = useMemo(() => getNextBusinessDays(5), []);
  const [selectedDay, setSelectedDay] = useState(businessDays[0]?.value ?? '');
  const [selectedSlot, setSelectedSlot] = useState(TIME_WINDOWS[0]);
  const [topic, setTopic] = useState(DEMO_TOPICS[0]);
  const [name, setName] = useState('');
  const [note, setNote] = useState('');

  const whatsappText = useMemo(() => {
    const sender = name.trim() || 'A visitor';
    const parts = [
      `Hello NexonTech, I would like to book a Free Demo slot.`,
      `Name: ${sender}`,
      `Topic: ${topic}`,
      `Preferred Date: ${selectedDay}`,
      `Time Window: ${selectedSlot}`,
    ];
    if (note.trim()) {
      parts.push(`Note: ${note.trim()}`);
    }
    return parts.join('\n');
  }, [name, topic, selectedDay, selectedSlot, note]);

  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-medium text-[#525866] dark:text-[#9CA3AF] mb-2.5 flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-[#2D7A00] dark:text-[#A3FF12]" aria-hidden="true" />
          1. Pick a preferred day (Mon–Sat, IST)
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
          {businessDays.map((day) => {
            const active = selectedDay === day.value;
            return (
              <button
                key={day.value}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedDay(day.value)}
                className={`px-2 py-2.5 rounded-lg border text-center transition-colors cursor-pointer ${
                  active
                    ? 'border-[#2D7A00] dark:border-[#A3FF12] bg-[#111318] dark:bg-[#A3FF12] text-[#FFFFFF] dark:text-[#0B0C0F]'
                    : 'border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#111318] dark:text-[#E5E7EB] hover:border-[#828A99]'
                }`}
              >
                <div className="text-[11px] font-medium opacity-80">{day.weekday}</div>
                <div className="text-xs font-mono font-semibold tabular-nums mt-0.5">
                  {day.label}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="text-xs font-medium text-[#525866] dark:text-[#9CA3AF] mb-2.5 flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-[#2D7A00] dark:text-[#A3FF12]" aria-hidden="true" />
          2. Choose an IST time window
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {TIME_WINDOWS.map((slot) => {
            const active = selectedSlot === slot;
            return (
              <button
                key={slot}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedSlot(slot)}
                className={`px-3 py-2.5 rounded-lg border font-mono text-xs tabular-nums transition-colors cursor-pointer text-left ${
                  active
                    ? 'border-[#2D7A00] dark:border-[#A3FF12] bg-[#F4FBE8] dark:bg-[#192211] text-[#111318] dark:text-[#A3FF12] font-semibold'
                    : 'border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#454B57] dark:text-[#C5CBD6] hover:border-[#828A99]'
                }`}
              >
                {slot}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="slot-name"
            className="block text-xs font-medium text-[#111318] dark:text-[#E5E7EB] mb-1.5"
          >
            Your Name
          </label>
          <input
            id="slot-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#111318] dark:text-[#F3F4F6] placeholder:text-[#828A99] focus:border-[#2D7A00] dark:focus:border-[#A3FF12] transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="slot-topic"
            className="block text-xs font-medium text-[#111318] dark:text-[#E5E7EB] mb-1.5"
          >
            Demo Topic
          </label>
          <select
            id="slot-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#111318] dark:text-[#F3F4F6] focus:border-[#2D7A00] dark:focus:border-[#A3FF12] transition-colors"
          >
            {DEMO_TOPICS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="slot-note"
          className="block text-xs font-medium text-[#111318] dark:text-[#E5E7EB] mb-1.5"
        >
          Optional Brief Note
        </label>
        <input
          id="slot-note"
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="e.g., 3 supermarket branches or CANoe HIL bench"
          className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#111318] dark:text-[#F3F4F6] placeholder:text-[#828A99] focus:border-[#2D7A00] dark:focus:border-[#A3FF12] transition-colors"
        />
      </div>

      {/* Live message preview */}
      <div className="rounded-lg border border-[#ECEEF2] dark:border-[#242832] bg-[#F4F5F7] dark:bg-[#0E0F12] p-3.5">
        <p className="text-[11px] font-medium text-[#525866] dark:text-[#9CA3AF] mb-1">
          Ready-to-send WhatsApp message preview (+91 99627 83386)
        </p>
        <pre className="text-xs font-mono text-[#323741] dark:text-[#D1D5DB] whitespace-pre-wrap leading-relaxed">
          {whatsappText}
        </pre>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <span className="text-xs text-[#525866] dark:text-[#9CA3AF]">
          Confirms directly on WhatsApp with Ponnarasu.
        </span>
        <a
          href={`https://wa.me/919962783386?text=${encodeURIComponent(whatsappText)}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent('demo_slot_clicked', {
              topic,
              slot: selectedSlot,
            })
          }
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-md bg-[#A3FF12] text-[#0B0C0F] hover:bg-[#B4FF3D] active:scale-[0.98] transition-all"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          Send Slot on WhatsApp
        </a>
      </div>
    </div>
  );
}
