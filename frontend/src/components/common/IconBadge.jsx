import { Code2 } from "lucide-react";
import { iconMap } from "../../utils/iconMap.js";

export default function IconBadge({ name, className = "" }) {
  const Icon = iconMap[name] || Code2;
  return <Icon className={className} />;
}
