import { SmartImg } from "@/components/site/SmartImg";
import { cn } from "@/lib/utils";

export function Avatar({ name, src, className }: { name: string; src?: string; className?: string }) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");
  return src ? (
    <SmartImg alt={name} className={cn("size-12 shrink-0 rounded-full object-cover", className)} loading="lazy" src={src} />
  ) : (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-sky text-sm font-extrabold text-white",
        className,
      )}
    >
      {initials}
    </span>
  );
}
