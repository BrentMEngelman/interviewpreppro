import { FiCloud, FiCode, FiDatabase, FiLayers, FiShield, FiSun, FiZap } from "react-icons/fi";

const icons = {
  database: FiDatabase,
  code: FiCode,
  api: FiZap,
  react: FiLayers,
  shield: FiShield,
  cloud: FiCloud,
  sparkles: FiSun,
};
const colors = {
  violet: "bg-violet-500/15 text-violet-300",
  blue: "bg-blue-500/15 text-blue-300",
  green: "bg-emerald-500/15 text-emerald-300",
  cyan: "bg-cyan-500/15 text-cyan-300",
  orange: "bg-orange-500/15 text-orange-300",
  pink: "bg-pink-500/15 text-pink-300",
  yellow: "bg-amber-500/15 text-amber-300",
};

export default function CategoryIcon({ category, className = "" }) {
  const Icon = icons[category.icon] || FiLayers;
  return <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg ${colors[category.color] || colors.violet} ${className}`}><Icon aria-hidden="true" /></span>;
}
