/**
 * Illustrations des leçons « Apprendre les gestes » — dessins originaux en SVG,
 * dans le même style que la grand-mère. Chaque scène a un cadre vert (bon geste)
 * ou rouge (danger).
 */

export type SceneId =
  | "hold-head" | "no-shake" | "carry-back" | "carry-danger"
  | "feed-position" | "feed-latch"
  | "sleep-back" | "sleep-danger" | "sleep-net"
  | "kangaroo" | "warm" | "cord" | "cord-danger";

const SKIN = "#7a4a2e";
const BABY = "#8a5a3a";
const INK = "#2b1d16";
const WRAP = "#f6efe3";
const PAGNE = "#c2417a";
const GOOD = "#1f8f84";
const BAD = "#dc2626";

const Baby = ({ x, y, r = 0, s = 1, face = true, sleeping = false }: { x: number; y: number; r?: number; s?: number; face?: boolean; sleeping?: boolean }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={22} rx={15} ry={24} fill={WRAP} stroke="#e2d4bd" strokeWidth={1.5} />
    <path d="M-12 14 Q0 22 12 14" stroke="#e2d4bd" strokeWidth={1.5} fill="none" />
    <circle cx={0} cy={-6} r={12} fill={BABY} />
    {face && (sleeping ? (
      <g stroke={INK} strokeWidth={1.3} fill="none" strokeLinecap="round"><path d="M-6 -6 Q-4 -4 -2 -6" /><path d="M2 -6 Q4 -4 6 -6" /><path d="M-2 0 Q0 1.5 2 0" /></g>
    ) : (
      <g><circle cx={-4} cy={-7} r={1.5} fill={INK} /><circle cx={4} cy={-7} r={1.5} fill={INK} /><path d="M-3 -1 Q0 2 3 -1" stroke={INK} strokeWidth={1.3} fill="none" strokeLinecap="round" /></g>
    ))}
  </g>
);

/** Bébé couché vu de côté : sur le dos (nez vers le haut) ou sur le ventre (visage contre le matelas). */
const LyingBaby = ({ x, y, back = true, s = 1 }: { x: number; y: number; back?: boolean; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={18} cy={0} rx={34} ry={13} fill={WRAP} stroke="#e2d4bd" strokeWidth={1.5} />
    <circle cx={-26} cy={-3} r={13} fill={BABY} />
    {back ? (
      <g>
        <path d="M-27 -16 Q-22 -21 -19 -15" fill={BABY} />
        <path d="M-31 -6 Q-28 -4 -25 -6" stroke={INK} strokeWidth={1.3} fill="none" strokeLinecap="round" />
        <path d="M-29 3 Q-26 5 -23 3" stroke={INK} strokeWidth={1.2} fill="none" strokeLinecap="round" />
        <ellipse cx={-22} cy={-15} rx={3} ry={2.2} fill={BABY} />
      </g>
    ) : (
      <g>
        <path d="M-37 -8 Q-26 -20 -14 -10" stroke="#3a2418" strokeWidth={3} fill="none" />
        <ellipse cx={-25} cy={10} rx={3} ry={2.2} fill={BABY} />
      </g>
    )}
  </g>
);

const Mother = ({ x = 0, y = 0 }: { x?: number; y?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-40 150 C-40 95 -25 80 0 80 C25 80 40 95 40 150 Z" fill={PAGNE} />
    <rect x={-7} y={62} width={14} height={20} rx={5} fill="#5e3820" />
    <ellipse cx={0} cy={44} rx={22} ry={24} fill={SKIN} />
    <path d="M-23 40 C-26 14 -10 6 0 6 C10 6 26 14 23 40 C18 28 8 24 0 24 C-8 24 -18 28 -23 40 Z" fill="#1f8f84" />
    <circle cx={-8} cy={44} r={2} fill={INK} /><circle cx={8} cy={44} r={2} fill={INK} />
    <path d="M-6 55 Q0 60 6 55" stroke={INK} strokeWidth={1.6} fill="none" strokeLinecap="round" />
  </g>
);

const Hand = ({ x, y, r = 0 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <ellipse cx={0} cy={0} rx={16} ry={9} fill={SKIN} />
    <ellipse cx={-14} cy={-5} rx={5} ry={3.5} fill={SKIN} />
  </g>
);

const Check = ({ ok }: { ok: boolean }) =>
  ok ? (
    <g transform="translate(262 32)"><circle r={20} fill={GOOD} /><path d="M-9 0 L-3 7 L10 -7" stroke="#fff" strokeWidth={4.5} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
  ) : (
    <g transform="translate(262 32)"><circle r={20} fill={BAD} /><path d="M-8 -8 L8 8 M8 -8 L-8 8" stroke="#fff" strokeWidth={4.5} strokeLinecap="round" /></g>
  );

const Cross = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={BAD} strokeWidth={6} strokeLinecap="round"><path d="M-16 -16 L16 16 M16 -16 L-16 16" /></g>
);

const Net = () => (
  <g fill="none" stroke={GOOD} strokeWidth={1.2} opacity={0.7}>
    <path d="M40 150 Q150 20 260 150" strokeWidth={2} />
    {[60, 90, 120, 150, 180, 210, 240].map((x) => <path key={x} d={`M${x} 150 L150 62`} />)}
  </g>
);

const Crib = () => (
  <g>
    <rect x={40} y={150} width={220} height={18} rx={4} fill="#c98a4b" />
    <rect x={46} y={140} width={208} height={12} rx={4} fill="#fff" stroke="#e5e0da" />
    <rect x={40} y={168} width={10} height={22} fill="#a86f38" /><rect x={250} y={168} width={10} height={22} fill="#a86f38" />
  </g>
);

export default function Scene({ id, className = "" }: { id: SceneId; className?: string }) {
  const ok = !["no-shake", "carry-danger", "sleep-danger", "cord-danger"].includes(id);
  let body: React.ReactNode = null;

  switch (id) {
    case "hold-head":
      body = (<g><Baby x={150} y={90} r={-90} s={1.5} /><Hand x={102} y={98} r={10} /><Hand x={185} y={110} r={-5} />
        <circle cx={104} cy={92} r={30} fill="none" stroke={GOOD} strokeWidth={3} strokeDasharray="6 5" /></g>);
      break;
    case "no-shake":
      body = (<g><Baby x={150} y={70} s={1.4} />
        <g stroke={INK} strokeWidth={3} strokeLinecap="round" opacity={0.6}><path d="M105 60 Q95 75 105 90" /><path d="M92 55 Q80 75 92 95" /><path d="M195 60 Q205 75 195 90" /><path d="M208 55 Q220 75 208 95" /></g>
        <Cross x={150} y={95} s={2.2} /></g>);
      break;
    case "carry-back":
      body = (<g><Mother x={130} y={30} />
        <Baby x={178} y={95} s={1.05} />
        <path d="M95 140 Q150 100 205 135" stroke="#f2b33d" strokeWidth={14} fill="none" strokeLinecap="round" />
        <circle cx={178} cy={88} r={20} fill="none" stroke={GOOD} strokeWidth={3} strokeDasharray="6 5" /></g>);
      break;
    case "carry-danger":
      body = (<g><Mother x={130} y={30} />
        <Baby x={180} y={100} s={1.05} face={false} />
        <path d="M95 105 Q150 70 210 100" stroke="#f2b33d" strokeWidth={22} fill="none" strokeLinecap="round" />
        <Cross x={180} y={92} s={1.2} /></g>);
      break;
    case "feed-position":
      body = (<g><Mother x={150} y={20} />
        <Baby x={150} y={130} r={-90} s={1.1} />
        <path d="M112 142 Q150 165 188 142" stroke={SKIN} strokeWidth={12} fill="none" strokeLinecap="round" />
        <path d="M95 110 L205 110" stroke={GOOD} strokeWidth={2.5} strokeDasharray="6 5" /></g>);
      break;
    case "feed-latch":
      body = (<g>
        <path d="M300 20 Q190 30 190 110 Q190 190 300 195 Z" fill="#9a6040" />
        <ellipse cx={192} cy={112} rx={10} ry={20} fill="#6e3f26" />
        <g transform="translate(130 108)">
          <circle cx={0} cy={0} r={46} fill={BABY} />
          <path d="M-30 -36 Q-8 -52 18 -40" stroke="#3a2418" strokeWidth={4} fill="none" />
          <path d="M44 -18 Q58 -8 46 0 Z" fill={BABY} />
          <path d="M45 -6 L60 6 L46 24 Z" fill="#3a1a12" />
          <path d="M46 24 Q56 30 50 36" stroke="#c0607a" strokeWidth={4} fill="none" strokeLinecap="round" />
          <path d="M14 -16 Q20 -12 26 -16" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
          <ellipse cx={-14} cy={4} rx={7} ry={10} fill="#6e4329" />
        </g>
        <circle cx={186} cy={112} r={30} fill="none" stroke={GOOD} strokeWidth={3} strokeDasharray="6 5" /></g>);
      break;
    case "sleep-back":
      body = (<g><Crib /><LyingBaby x={150} y={126} s={1.4} /><path d="M118 98 L118 80 M110 88 L118 80 L126 88" stroke={GOOD} strokeWidth={3} fill="none" strokeLinecap="round" /></g>);
      break;
    case "sleep-net":
      body = (<g><Crib /><LyingBaby x={150} y={126} s={1.4} /><Net /></g>);
      break;
    case "sleep-danger":
      body = (<g><Crib />
        <ellipse cx={92} cy={128} rx={34} ry={13} fill="#f4d9a8" stroke="#e0bf86" />
        <LyingBaby x={160} y={126} back={false} s={1.3} />
        <path d="M168 128 Q200 100 240 128 L240 140 L168 140 Z" fill="#a5b8e0" opacity={0.95} />
        <Cross x={125} y={90} s={1.2} /></g>);
      break;
    case "kangaroo":
      body = (<g><Mother x={150} y={10} />
        <Baby x={150} y={108} s={0.95} sleeping />
        <path d="M108 140 Q150 128 192 140 L192 160 Q150 150 108 160 Z" fill="#f2b33d" /></g>);
      break;
    case "warm":
      body = (<g><Baby x={150} y={70} s={1.5} sleeping />
        <path d="M132 52 Q150 30 168 52 Z" fill="#c2417a" /><circle cx={150} cy={34} r={5} fill="#c2417a" />
        <g stroke="#f2b33d" strokeWidth={3} strokeLinecap="round"><path d="M80 60 L95 66" /><path d="M78 90 L94 90" /><path d="M220 60 L205 66" /><path d="M222 90 L206 90" /></g></g>);
      break;
    case "cord":
      body = (<g><ellipse cx={150} cy={110} rx={70} ry={55} fill={BABY} />
        <circle cx={150} cy={110} r={9} fill="#d8b98f" stroke="#b08a5a" strokeWidth={2} />
        <circle cx={150} cy={110} r={26} fill="none" stroke={GOOD} strokeWidth={3} strokeDasharray="6 5" /></g>);
      break;
    case "cord-danger":
      body = (<g><ellipse cx={130} cy={115} rx={70} ry={55} fill={BABY} />
        <circle cx={130} cy={115} r={9} fill="#d8b98f" stroke="#b08a5a" strokeWidth={2} />
        <g transform="translate(225 105)"><rect x={-18} y={-10} width={36} height={40} rx={5} fill="#f2e6d0" stroke={INK} /><rect x={-20} y={-18} width={40} height={10} rx={3} fill="#8a6a4a" /></g>
        <path d="M200 110 Q170 112 145 115" stroke="#8a6a4a" strokeWidth={3} strokeDasharray="4 4" fill="none" />
        <Cross x={225} y={118} s={1.1} /></g>);
      break;
  }

  return (
    <svg viewBox="0 0 300 200" className={`w-full rounded-xl ${className}`} role="img" aria-label={id}>
      <rect x={1} y={1} width={298} height={198} rx={14} fill={ok ? "#effaf8" : "#fdecec"} stroke={ok ? GOOD : BAD} strokeWidth={2} />
      {body}
      <Check ok={ok} />
    </svg>
  );
}
