import { Brush, Calculator, Camera, Languages, Laptop, Scale, Scissors, Sparkles, Sprout, Users, Zap } from "lucide-react";

import type { CourseIconName } from "@/data/site";

const icons = {
  camera: Camera,
  calculator: Calculator,
  language: Languages,
  users: Users,
  laptop: Laptop,
  scale: Scale,
  scissors: Scissors,
  sprout: Sprout,
  brush: Brush,
  sparkles: Sparkles,
  zap: Zap,
};

export function CourseIcon({ name, className }: { name: CourseIconName; className?: string }) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" className={className} />;
}
