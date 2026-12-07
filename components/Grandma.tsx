import ListenButton from "@/components/ListenButton";
/**
 * Grand-mère guide de MamaSanté — illustration originale en SVG (aucune image externe,
 * très légère, s'affiche même hors connexion).
 * - mood : l'expression et le geste
 * - item : un objet tenu dans la main gauche (pour les conseils)
 */

export type Mood = "happy" | "explain" | "worried" | "alert" | "point" | "listen" | "baby" | "open";
export type Item = "pill" | "net" | "syringe" | "tube" | "bowl" | "bag" | "calendar" | "stethoscope" | "chart";

const SKIN = "#7a4a2e";
const SKIN_DARK = "#5e3820";
const DRESS = "#ffffff";
const DRESS_LINE = "#d8cfc8";
const ROSE = "#c2417a";
const WRAP = "#1f8f84";
const INK = "#2b1d16";

type Pt = [number, number];
type Arms = { left: [Pt, Pt]; right: [Pt, Pt] }; // [point de contrôle, main]

const POSES: Record<Mood, Arms> = {
  happy: { left: [[32, 102], [33, 113]], right: [[88, 102], [87, 113]] },
  explain: { left: [[32, 102], [33, 113]], right: [[102, 88], [98, 66]] },
  worried: { left: [[26, 82], [45, 69]], right: [[94, 82], [75, 69]] },
  alert: { left: [[32, 102], [33, 113]], right: [[104, 86], [101, 62]] },
  point: { left: [[32, 102], [33, 113]], right: [[98, 84], [112, 78]] },
  listen: { left: [[32, 102], [33, 113]], right: [[102, 76], [86, 58]] },
  baby: { left: [[36, 108], [52, 100]], right: [[84, 108], [68, 100]] },
  open: { left: [[22, 92], [12, 76]], right: [[98, 92], [108, 76]] },
};

function Eyes({ mood }: { mood: Mood }) {
  const r = mood === "alert" ? 2.6 : 2.2;
  return (
    <g fill={INK}>
      <ellipse cx={52} cy={55.5} rx={3.6} ry={3.1} fill="#fff" />
      <ellipse cx={68} cy={55.5} rx={3.6} ry={3.1} fill="#fff" />
      <circle cx={52} cy={55.5} r={r} />
      <circle cx={68} cy={55.5} r={r} />
      <circle cx={52.8} cy={54.6} r={0.7} fill="#fff" />
      <circle cx={68.8} cy={54.6} r={0.7} fill="#fff" />
    </g>
  );
}

function Brows({ mood }: { mood: Mood }) {
  const d =
    mood === "worried"
      ? ["M47 49.5 L55 46.5", "M73 49.5 L65 46.5"]
      : mood === "alert"
        ? ["M47 45.5 Q51 43.5 55 45.5", "M65 45.5 Q69 43.5 73 45.5"]
        : ["M47.5 48 Q51 46.5 55 48", "M65 48 Q69 46.5 72.5 48"];
  return (
    <g stroke="#e8e0dc" strokeWidth={1.8} fill="none" strokeLinecap="round">
      {d.map((p) => <path key={p} d={p} />)}
    </g>
  );
}

function Mouth({ mood }: { mood: Mood }) {
  switch (mood) {
    case "worried":
      return <path d="M55 67.5 Q60 64.5 65 67.5" stroke={INK} strokeWidth={1.8} fill="none" strokeLinecap="round" />;
    case "alert":
      return <ellipse cx={60} cy={66.5} rx={3.2} ry={3.6} fill={INK} />;
    case "explain":
    case "point":
    case "listen":
      return <path d="M54 64 Q60 69.5 66 64 Q60 66.5 54 64 Z" fill={INK} />;
    default:
      return (
        <g>
          <path d="M52.5 63.5 Q60 72 67.5 63.5 Z" fill={INK} />
          <path d="M55.5 67.3 Q60 69.8 64.5 67.3 Q60 70.5 55.5 67.3 Z" fill="#e2708f" />
        </g>
      );
  }
}

function HeldItem({ item }: { item: Item }) {
  // dessiné autour de la main gauche levée (24, 74)
  const g = (children: React.ReactNode) => <g transform="translate(24 62)">{children}</g>;
  switch (item) {
    case "pill":
      return g(<g transform="rotate(-30)"><rect x={-10} y={-4.5} width={20} height={9} rx={4.5} fill="#fff" stroke={INK} strokeWidth={1.2} /><path d="M0 -4.5 V4.5" stroke={INK} strokeWidth={1.2} /><rect x={-10} y={-4.5} width={10} height={9} rx={4.5} fill="#f2b33d" /></g>);
    case "net":
      return g(<g><path d="M-11 -10 Q0 -16 11 -10 L13 10 L-13 10 Z" fill="#e6f4f1" stroke={WRAP} strokeWidth={1.2} /><path d="M-6 -12 L-8 10 M0 -13 V10 M6 -12 L8 10 M-12 -2 H12 M-12.5 5 H12.5" stroke={WRAP} strokeWidth={0.7} /></g>);
    case "syringe":
      return g(<g transform="rotate(-40)"><rect x={-11} y={-3.5} width={17} height={7} rx={1.5} fill="#fff" stroke={INK} strokeWidth={1.2} /><rect x={-9} y={-2} width={9} height={4} fill="#7cc6bd" /><path d="M6 0 H13 M-11 -5 V5 M-14 0 H-11" stroke={INK} strokeWidth={1.4} /></g>);
    case "tube":
      return g(<g transform="rotate(-15)"><rect x={-3.5} y={-12} width={7} height={22} rx={3.5} fill="#fff" stroke={INK} strokeWidth={1.2} /><rect x={-3.5} y={0} width={7} height={10} rx={3.5} fill="#e05656" /></g>);
    case "bowl":
      return g(<g><circle cx={-5} cy={-5} r={3.5} fill="#5aa84f" /><circle cx={1} cy={-6.5} r={3.5} fill="#f2b33d" /><circle cx={6} cy={-4.5} r={3} fill="#e05656" /><path d="M-12 -3 H12 Q11 9 0 9 Q-11 9 -12 -3 Z" fill="#c98a4b" stroke={INK} strokeWidth={1.1} /></g>);
    case "bag":
      return g(<g><path d="M-5 -8 Q0 -15 5 -8" stroke={INK} strokeWidth={1.6} fill="none" /><rect x={-11} y={-8} width={22} height={17} rx={3} fill="#f2b33d" stroke={INK} strokeWidth={1.1} /><path d="M-3 0 H3 M0 -3 V3" stroke="#fff" strokeWidth={2.2} /></g>);
    case "calendar":
      return g(<g><rect x={-11} y={-10} width={22} height={20} rx={2.5} fill="#fff" stroke={INK} strokeWidth={1.1} /><rect x={-11} y={-10} width={22} height={6} rx={2.5} fill={ROSE} /><g fill={WRAP}><circle cx={-5} cy={1} r={1.6} /><circle cx={0} cy={1} r={1.6} /><circle cx={5} cy={1} r={1.6} /><circle cx={-5} cy={6} r={1.6} /><circle cx={0} cy={6} r={1.6} fill={ROSE} /></g></g>);
    case "stethoscope":
      return g(<g fill="none" stroke={INK} strokeWidth={1.6} strokeLinecap="round"><path d="M-7 -11 V-3 Q-7 4 0 4 Q7 4 7 -3 V-11" /><path d="M0 4 V9 Q0 13 5 13" /><circle cx={8} cy={12} r={3} fill={WRAP} /></g>);
    case "chart":
      return g(<g><rect x={-11} y={-10} width={22} height={20} rx={2.5} fill="#fff" stroke={INK} strokeWidth={1.1} /><rect x={-7} y={0} width={3.5} height={7} fill={WRAP} /><rect x={-1.7} y={-4} width={3.5} height={11} fill={ROSE} /><rect x={3.6} y={-7} width={3.5} height={14} fill="#f2b33d" /></g>);
  }
}

export default function Grandma({ mood = "happy", item, size = 96, className = "", title }: { mood?: Mood; item?: Item; size?: number; className?: string; title?: string }) {
  const pose = { ...POSES[mood] };
  if (item) {
    pose.left = [[24, 92], [24, 74]]; // main gauche levée qui tient l'objet
    pose.right = POSES.happy.right;   // l'autre bras reste baissé
  }
  const arm = (side: "left" | "right") => {
    const start: Pt = side === "left" ? [39, 92] : [81, 92];
    const [c, h] = pose[side];
    return (
      <g key={side}>
        <path d={`M${start[0]} ${start[1]} Q${c[0]} ${c[1]} ${h[0]} ${h[1]}`} stroke={DRESS_LINE} strokeWidth={10.4} fill="none" strokeLinecap="round" />
        <path d={`M${start[0]} ${start[1]} Q${c[0]} ${c[1]} ${h[0]} ${h[1]}`} stroke={DRESS} strokeWidth={8} fill="none" strokeLinecap="round" />
        <circle cx={h[0]} cy={h[1]} r={4.8} fill={SKIN} />
        {(mood === "explain" || mood === "alert") && side === "right" && (
          <g fill={SKIN}>
            <ellipse cx={h[0]} cy={h[1] - 4} rx={5.2} ry={6.5} />
            <ellipse cx={h[0] - 5.5} cy={h[1] - 1} rx={1.8} ry={3.2} transform={`rotate(-30 ${h[0] - 5.5} ${h[1] - 1})`} />
            <path d={`M${h[0] - 2.4} ${h[1] - 9} V${h[1] - 5} M${h[0]} ${h[1] - 10} V${h[1] - 5} M${h[0] + 2.4} ${h[1] - 9} V${h[1] - 5}`} stroke={SKIN_DARK} strokeWidth={0.7} />
          </g>
        )}
        {mood === "point" && side === "right" && <rect x={h[0]} y={h[1] - 1.6} width={8} height={3.2} rx={1.6} fill={SKIN} />}
      </g>
    );
  };

  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={className} role="img" aria-label={title ?? "Grand-mère"}>
      {title && <title>{title}</title>}
      <circle cx={60} cy={60} r={58} fill={mood === "alert" ? "#fde2e2" : mood === "worried" ? "#fdf0d8" : "#fbe4ee"} />
      <clipPath id="gm-clip"><circle cx={60} cy={60} r={58} /></clipPath>
      <g clipPath="url(#gm-clip)">
        {/* corps : pagne */}
        <path d="M26 122 C26 94 40 84 60 84 C80 84 94 94 94 122 Z" fill={DRESS} stroke={DRESS_LINE} strokeWidth={1.2} />
        <path d="M51 84.5 Q60 91 69 84.5" stroke={DRESS_LINE} strokeWidth={1.2} fill="none" />
        {/* cou */}
        <rect x={54} y={70} width={12} height={15} rx={4} fill={SKIN_DARK} />
        {mood !== "worried" && arm("left")}
        {mood !== "worried" && mood !== "listen" && arm("right")}
        {mood === "baby" && (
          <g>
            <ellipse cx={60} cy={100} rx={15} ry={9} fill="#fff7e8" stroke="#e8d6b8" strokeWidth={1} />
            <circle cx={50} cy={96} r={6} fill="#8a5a3a" />
            <path d="M47.5 96 Q48.5 95 49.5 96 M51 96 Q52 95 53 96" stroke={INK} strokeWidth={0.8} fill="none" />
          </g>
        )}
      </g>
      {/* tête */}
      <circle cx={40} cy={57} r={4.2} fill={SKIN} />
      <circle cx={80} cy={57} r={4.2} fill={SKIN} />
      <circle cx={40} cy={63} r={2.4} fill="#f2b33d" />
      <circle cx={80} cy={63} r={2.4} fill="#f2b33d" />
      <ellipse cx={60} cy={56} rx={20} ry={21} fill={SKIN} />
      {/* foulard noué */}
      <path d="M38.5 54 C35 32 48 25 60 25 C72 25 85 32 81.5 54 C77 44 69 40 60 40 C51 40 43 44 38.5 54 Z" fill={WRAP} />
      <path d="M41 45 C48 38 72 38 79 45" stroke="#f2b33d" strokeWidth={2} fill="none" />
      <ellipse cx={51} cy={24} rx={9} ry={5.5} fill={WRAP} transform="rotate(-20 51 24)" />
      <ellipse cx={69} cy={24} rx={9} ry={5.5} fill={WRAP} transform="rotate(20 69 24)" />
      <circle cx={60} cy={26} r={4.5} fill="#16756c" />
      {/* visage */}
      <ellipse cx={47} cy={62.5} rx={3.6} ry={2.2} fill="#e2708f" opacity={0.45} />
      <ellipse cx={73} cy={62.5} rx={3.6} ry={2.2} fill="#e2708f" opacity={0.45} />
      <Brows mood={mood} />
      <Eyes mood={mood} />
      {/* nez */}
      <path d="M58 62 Q60 63.4 62 62" stroke={SKIN_DARK} strokeWidth={1.1} fill="none" strokeLinecap="round" />
      <g stroke={SKIN_DARK} strokeWidth={0.9} fill="none" strokeLinecap="round">
        <path d="M43.5 53 L41.5 52 M43.5 56 L41.5 56.5" />
        <path d="M76.5 53 L78.5 52 M76.5 56 L78.5 56.5" />
      </g>
      <Mouth mood={mood} />
      {/* bras par-dessus le visage pour certains gestes */}
      {mood === "worried" && <>{arm("left")}{arm("right")}</>}
      {mood === "listen" && arm("right")}
      {item && <HeldItem item={item} />}
      {mood === "alert" && <text x={100} y={30} fontSize={20} fontWeight={800} fill="#dc2626">!</text>}
    </svg>
  );
}

/** Photo de la grand-mère (portrait réaliste), en rond. */
export function GrandmaPhoto({ size = 88, large = false, className = "" }: { size?: number; large?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={large ? "/images/grand-mere-portrait.jpg" : "/images/grand-mere-visage.jpg"}
      alt="Grand-mère"
      width={size}
      height={size}
      className={`rounded-full object-cover border-4 border-white shadow-md ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

/** Bulle de parole de la grand-mère : photo par défaut, ou dessin si on veut une expression précise. */
export function Speech({ mood = "happy", children, size = 88, drawing = false, audioKey }: { mood?: Mood; children: React.ReactNode; size?: number; drawing?: boolean; audioKey?: string }) {
  return (
    <div className="flex items-end gap-3">
      {drawing ? <Grandma mood={mood} size={size} className="shrink-0" /> : <GrandmaPhoto size={size} className="shrink-0" />}
      <div className="relative flex items-center gap-3 rounded-2xl rounded-bl-none bg-white border border-mama-100 px-4 py-3 shadow-sm">
        <span>{children}</span>
        {typeof children === "string" && <ListenButton text={children} audioKey={audioKey} compact />}
      </div>
    </div>
  );
}
