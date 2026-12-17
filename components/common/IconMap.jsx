import {
  TrendingUp,
  Landmark,
  Newspaper,
  Palette,
  MapPin,
  BarChart3,
  Radio,
  Hash,
  Compass,
  Layers,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Target,
  Globe,
  Users,
  Clock,
  Award,
} from "lucide-react";

const ICON_MAP = {
  TrendingUp,
  Landmark,
  Newspaper,
  Palette,
  MapPin,
  BarChart3,
  Radio,
  Hash,
  Compass,
  Layers,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Target,
  Globe,
  Users,
  Clock,
  Award,
};

export function ServiceIcon({ name, className = "w-5 h-5" }) {
  const Icon = ICON_MAP[name] || Compass;
  return <Icon className={className} strokeWidth={1.6} aria-hidden="true" />;
}
