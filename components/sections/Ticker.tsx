'use client';

const ITEMS = [
  'PRIVATE LABEL',
  'LOW MOQ',
  'CUSTOM PACKAGING',
  'EXPORT LOGISTICS',
  'QUALITY CONTROL',
  'LAHORE & FAISALABAD',
  'FOB KARACHI',
  '50 UNIT MINIMUM',
];

export default function Ticker() {
  return (
    <div className="bg-[#B85C38] py-3 overflow-hidden">
      {/*
        Two identical tracks side-by-side inside a flex container.
        The animation slides the whole row left by exactly 50%,
        at which point track-2 is in the same position track-1 started —
        the keyframe resets to 0 and the loop is perfectly seamless.
      */}
      <div
        className="flex w-max"
        style={{ animation: 'marquee 22s linear infinite' }}
      >
        {/* Track 1 */}
        <ul className="flex items-center gap-0 list-none m-0 p-0">
          {ITEMS.map((item, i) => (
            <li key={i} className="flex items-center flex-shrink-0">
              <span className="text-white text-xs font-medium tracking-[0.25em] uppercase px-6 whitespace-nowrap">
                {item}
              </span>
              <span className="text-white/40 text-sm select-none">•</span>
            </li>
          ))}
        </ul>

        {/* Track 2 — exact duplicate, butts up against Track 1 */}
        <ul className="flex items-center gap-0 list-none m-0 p-0" aria-hidden="true">
          {ITEMS.map((item, i) => (
            <li key={i} className="flex items-center flex-shrink-0">
              <span className="text-white text-xs font-medium tracking-[0.25em] uppercase px-6 whitespace-nowrap">
                {item}
              </span>
              <span className="text-white/40 text-sm select-none">•</span>
            </li>
          ))}
        </ul>
      </div>

      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
