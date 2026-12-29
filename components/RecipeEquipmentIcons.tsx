import { EquipmentSvg } from "@/components/EquipmentSvg";
import type { ResolvedEquipment } from "@/lib/recipe-equipment";

interface RecipeEquipmentIconsProps {
  items: ResolvedEquipment[];
  className?: string;
}

export function RecipeEquipmentIcons({
  items,
  className,
}: RecipeEquipmentIconsProps) {
  if (items.length === 0) return null;

  return (
    <ul
      className={`mt-4 flex flex-wrap items-center justify-center gap-2 ${className ?? ""}`}
      aria-label="Nødvendigt grej"
    >
      {items.map((item) => (
        <li
          key={`${item.id}-${item.label}`}
          className="inline-flex items-center gap-2 rounded-xl border-2 border-bone/15 bg-ash/40 px-3 py-2 text-sm text-bone"
        >
          <span className="text-herb">
            <EquipmentSvg id={item.id} />
          </span>
          <span className="font-semibold tracking-wide">{item.label}</span>
        </li>
      ))}
    </ul>
  );
}
