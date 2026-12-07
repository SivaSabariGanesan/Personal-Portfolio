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

const ART = { 'titanium-fest': GatePass, 'kiosk-app': Kiosk, 'pms-devs': Roles };

export default function ProjectArt({ id }) {
  const Art = ART[id];
  return <div className={`art art-${id}`} aria-hidden="true">{Art && <Art />}</div>;
}
