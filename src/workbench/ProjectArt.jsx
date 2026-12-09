// src/workbench/ProjectArt.jsx
// One pixel illustration per project, drawn from what the project does.

const QR = 17;
const FINDERS = [[0, 0], [10, 0], [0, 10]];
const inFinder = (x, y) => (x < 8 && y < 8) || (x > QR - 9 && y < 8) || (x < 8 && y > QR - 9);
const QR_CELLS = [];
for (let y = 0; y < QR; y++)
  for (let x = 0; x < QR; x++)
    if (!inFinder(x, y) && (x * 7 + y * 13 + x * y * 3) % 5 < 2) QR_CELLS.push([x, y]);

function GatePass() {
  return (
    <svg viewBox="0 0 64 26">
      <rect x="8.200" y="2.200" width="49" height="23" fill="#0b0b09" />
      <rect x="7" y="1" width="49" height="23" fill="#fff" stroke="#0b0b09" strokeWidth=".5" />
      <g transform="translate(10 4)" shapeRendering="crispEdges">
        {QR_CELLS.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#0b0b09" />)}
        {FINDERS.map(([x, y]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`} fill="#0b0b09">
            <path d="M0 0h7v7h-7zM1 1v5h5v-5z" fillRule="evenodd" />
            <rect x="2" y="2" width="3" height="3" />
          </g>
        ))}
        <rect className="scan" x="-1" y="0" width="19" height="1" fill="#17863a" />
      </g>
      <path d="M31.500 1v23" stroke="#0b0b09" strokeWidth=".4" strokeDasharray="1 1" />
      <g className="px" fill="#0b0b09">
        <text x="34.500" y="8.500" fontSize="5">Gate pass</text>
        <text x="34.500" y="13.500" fontSize="3.800">3,400+ scans</text>
      </g>
      <rect x="34.500" y="16.500" width="17" height="5" fill="#3bff5b" stroke="#0b0b09" strokeWidth=".4" />
      <text className="px" x="43" y="20.300" fontSize="4" textAnchor="middle" fill="#0b0b09">Admitted</text>
    </svg>
  );
}

const WAVE = [8, 8, 8, 6, 9, 3, 13, 5, 8, 8, 7, 9, 8, 2, 14, 6, 8, 8, 8];

function Kiosk() {
  return (
    <svg viewBox="0 0 64 26">
      <rect x="7.200" y="3.200" width="30" height="19" fill="#17863a" />
      <rect x="6" y="2" width="30" height="19" fill="#0b0b09" />
      <g fill="#3bff5b" transform="translate(8.700 3.500)" shapeRendering="crispEdges">
        {WAVE.map((y, i) => (
          <rect key={i} className="blip" style={{ animationDelay: `${i * 70}ms` }} x={i * 1.3} y={y} width="1.300" height="1.300" />
        ))}
      </g>
      <rect x="18" y="21" width="6" height="4.500" fill="#0b0b09" />
      <g transform="translate(43 3)">
        <path transform="translate(1 1)" d="M0 0h14v20l-2-1.500-2 1.500-2-1.500-2 1.500-2-1.500-2 1.500-2-1.500z" fill="#0b0b09" />
        <path d="M0 0h14v20l-2-1.500-2 1.500-2-1.500-2 1.500-2-1.500-2 1.500-2-1.500z" fill="#fff" stroke="#0b0b09" strokeWidth=".4" />
        <text className="px" x="7" y="6" fontSize="5.500" textAnchor="middle" fill="#0b0b09">Paid</text>
        <path d="M2 9h10M2 11.500h7M2 14h10" stroke="#0b0b09" strokeWidth=".7" />
      </g>
    </svg>
  );
}

const ROLES = [
  [23.5, 1, 'Mentor', '#3bff5b'],
  [23.5, 9.5, 'President', '#fffbea'],
  [6, 18.5, 'VP', '#ffd84a'],
  [41, 18.5, 'Lead', '#ffd84a'],
];

function Roles() {
  return (
    <svg viewBox="0 0 64 26">
      <path d="M32 6v4M32 15v2M14.500 19v-2h35v2" fill="none" stroke="#fffbea" strokeWidth=".5" />
      {ROLES.map(([x, y, label, fill]) => (
        <g key={label} transform={`translate(${x} ${y})`}>
          <rect x=".8" y=".8" width="17" height="5.500" fill="#17863a" />
          <rect width="17" height="5.500" fill={fill} />
          <text className="px" x="8.500" y="4.150" fontSize="4.500" textAnchor="middle" fill="#0b0b09">{label}</text>
        </g>
      ))}
    </svg>
  );
}

// a hostel block: 4 floors x 6 rooms, most beds taken, one being booked right now
const FLOORS = 4;
const ROOMS = 6;
const FREE = new Set(['0-1', '0-4', '1-5', '2-2', '3-0', '3-3']);
const BOOKING = '1-2';

function Hostel() {
  return (
    <svg viewBox="0 0 64 26">
      <rect x="5.200" y="3.200" width="31" height="22" fill="#0b0b09" />
      <rect x="4" y="2" width="31" height="22" fill="#fffbea" stroke="#0b0b09" strokeWidth=".5" />
      <path d="M4 2l15.500-1.500L35 2" fill="none" stroke="#0b0b09" strokeWidth=".5" />
      <g shapeRendering="crispEdges">
        {Array.from({ length: FLOORS }, (_, f) =>
          Array.from({ length: ROOMS }, (_, r) => {
            const k = `${f}-${r}`;
            const fill = k === BOOKING ? '#ffd84a' : FREE.has(k) ? '#3bff5b' : '#0b0b09';
            return (
              <rect key={k} className={k === BOOKING ? 'blip' : undefined}
                x={6 + r * 4.6} y={4 + f * 5} width="3.600" height="3.800" fill={fill} />
            );
          })
        )}
      </g>
      <g transform="translate(41 3)">
        <rect x="1" y="1" width="19" height="20" fill="#0b0b09" />
        <rect width="19" height="20" fill="#fff" stroke="#0b0b09" strokeWidth=".4" />
        <g className="px" fill="#0b0b09">
          <text x="9.500" y="5.500" fontSize="4" textAnchor="middle">Allotted</text>
          <text x="9.500" y="10.500" fontSize="5" textAnchor="middle">B-204</text>
        </g>
        <path d="M3 13h13M3 15.500h9" stroke="#0b0b09" strokeWidth=".6" />
        <rect x="3" y="17" width="13" height="1.600" fill="#3bff5b" />
      </g>
    </svg>
  );
}

// Pathway I scorecard: [label, score, out of]
const CRITERIA = [
  ['Domain', 21, 25],
  ['Cross', 18, 25],
  ['Interview', 42, 50],
];
const RANKS = [['#1', 86], ['#2', 81], ['#3', 77]];

function Scorecard() {
  return (
    <svg viewBox="0 0 64 26">
      <g transform="translate(4 2)">
        <rect x="1" y="1" width="33" height="22" fill="#0b0b09" />
        <rect width="33" height="22" fill="#fff" stroke="#0b0b09" strokeWidth=".4" />
        <text className="px" x="2.500" y="5" fontSize="3.800" fill="#0b0b09">Pathway I</text>
        <rect x="22" y="1.800" width="9" height="3.600" fill="#0b0b09" />
        <text className="px" x="26.500" y="4.650" fontSize="2.900" textAnchor="middle" fill="#3bff5b">Locked</text>
        {CRITERIA.map(([label, score, max], i) => (
          <g key={label} transform={`translate(2.500 ${8 + i * 4.600})`} shapeRendering="crispEdges">
            <text className="px" x="0" y="2.400" fontSize="2.900" fill="#0b0b09">{label}</text>
            <rect x="11" y="0" width="14" height="2.800" fill="#fffbea" stroke="#0b0b09" strokeWidth=".3" />
            <rect className="blip" style={{ animationDelay: `${i * 200}ms` }} x="11" y="0" width={(14 * score) / max} height="2.800" fill="#17863a" />
            <text className="px" x="28" y="2.400" fontSize="2.900" textAnchor="middle" fill="#0b0b09">{score}</text>
          </g>
        ))}
      </g>
      <g transform="translate(42 2)">
        {RANKS.map(([rank, avg], i) => (
          <g key={rank} transform={`translate(0 ${i * 7.500})`}>
            <rect x=".8" y=".8" width="18" height="6" fill="#0b0b09" />
            <rect width="18" height="6" fill={i === 0 ? '#ffd84a' : '#fffbea'} stroke="#0b0b09" strokeWidth=".3" />
            <text className="px" x="2" y="4.300" fontSize="3.800" fill="#0b0b09">{rank}</text>
            <text className="px" x="16" y="4.300" fontSize="3.800" textAnchor="end" fill="#0b0b09">{avg}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

// warehouse shelves on the left, the movement ledger on the right
const SHELF = [[5, 3, 6], [2, 6, 4], [6, 1, 5]];
const LEDGER = [['IN', '+40'], ['OUT', '-12'], ['MOVE', '8'], ['ADJ', '-2']];

function Stock() {
  return (
    <svg viewBox="0 0 64 26">
      <g transform="translate(4 2)" shapeRendering="crispEdges">
        <rect x="1" y="1" width="27" height="22" fill="#0b0b09" />
        <rect width="27" height="22" fill="#fffbea" stroke="#0b0b09" strokeWidth=".4" />
        {SHELF.map((row, r) => (
          <g key={r} transform={`translate(2 ${2 + r * 6.800})`}>
            {row.map((h, i) => (
              <rect key={i} x={i * 8} y={6 - h} width="6.500" height={h} fill={r === 1 && i === 1 ? '#3bff5b' : '#0b0b09'} />
            ))}
            <rect x="-1" y="6" width="25" height=".6" fill="#0b0b09" />
          </g>
        ))}
      </g>
      <g transform="translate(37 2)">
        <rect x="1" y="1" width="23" height="22" fill="#0b0b09" />
        <rect width="23" height="22" fill="#fff" stroke="#0b0b09" strokeWidth=".4" />
        <rect x="1.500" y="1.500" width="8" height="3.400" fill="#3bff5b" />
        <text className="px blip" x="5.500" y="4.250" fontSize="2.600" textAnchor="middle" fill="#0b0b09">Live</text>
        {LEDGER.map(([kind, qty], i) => (
          <g key={kind} className="px" fontSize="3" fill="#0b0b09">
            <text x="2" y={9 + i * 3.800}>{kind}</text>
            <text x="21" y={9 + i * 3.800} textAnchor="end">{qty}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

// a phone with a route: one pin per day
const STOPS = [[5, 21], [14, 9], [22, 17], [31, 6]];

function Travel() {
  return (
    <svg viewBox="0 0 64 26">
      <g transform="translate(6 1)">
        <rect x="1" y="1" width="36" height="23" fill="#0b0b09" />
        <rect width="36" height="23" fill="#fffbea" stroke="#0b0b09" strokeWidth=".4" />
        <path d={`M${STOPS.map(([x, y]) => `${x} ${y}`).join('L')}`} fill="none" stroke="#0b0b09" strokeWidth=".6" strokeDasharray="1.200 .8" />
        {STOPS.map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <rect className={i === STOPS.length - 1 ? 'blip' : undefined} x="-2.200" y="-2.200" width="4.400" height="4.400" fill={i === STOPS.length - 1 ? '#3bff5b' : '#ffd84a'} stroke="#0b0b09" strokeWidth=".4" />
            <text className="px" x="0" y="1.100" fontSize="3.200" textAnchor="middle" fill="#0b0b09">{i + 1}</text>
          </g>
        ))}
      </g>
      <g transform="translate(47 2)">
        <rect x="1" y="1" width="12" height="22" fill="#0b0b09" />
        <rect width="12" height="22" fill="#0b0b09" stroke="#fffbea" strokeWidth=".5" />
        <rect x="1.500" y="2" width="9" height="17" fill="#fff" />
        <text className="px" x="6" y="6" fontSize="2.800" textAnchor="middle" fill="#0b0b09">Day 1</text>
        <path d="M3 8.500h6M3 10.500h4.500M3 12.500h6M3 14.500h3.500" stroke="#0b0b09" strokeWidth=".6" />
        <rect x="3" y="16" width="6" height="1.600" fill="#3bff5b" />
      </g>
    </svg>
  );
}

const ART = {
  stocksense: Stock,
  'travel-planner': Travel,
  'titanium-fest': GatePass,
  'hostel-booking': Hostel,
  'kiosk-app': Kiosk,
  'pms-devs': Roles,
  'devs-recruitment': Scorecard,
};

export default function ProjectArt({ id }) {
  const Art = ART[id];
  return <div className={`art art-${id}`} aria-hidden="true">{Art && <Art />}</div>;
}
