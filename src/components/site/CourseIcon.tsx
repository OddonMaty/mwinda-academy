import { Calculator, Camera, Languages, Laptop, Scale, Users } from "lucide-react";

import type { CourseIconName } from "@/data/site";

const icons = {
  camera: Camera,
  calculator: Calculator,
  language: Languages,
  users: Users,
  laptop: Laptop,
  scale: Scale,
};

export function CourseIcon({ name, className }: { name: CourseIconName; className?: string }) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" className={className} />;
}
