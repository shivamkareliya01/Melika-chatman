import { Heart } from "lucide-react";
import { useSavedHomes } from "@/hooks/use-saved-homes";
import { cn } from "@/lib/utils";

export function SaveButton({ id, title, className }: { id: string; title: string; className?: string }) {
  const { isSaved, toggle } = useSavedHomes();
  const saved = isSaved(id);
  return (
    <button
      type="button"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggle(id);
      }}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${title} from saved homes` : `Save ${title}`}
      className={cn(
        "inline-flex h-11 w-11 items-center justify-center rounded-full bg-background/90 text-foreground backdrop-blur-sm transition-[transform,background-color] duration-300 hover:scale-105 hover:bg-background",
        className,
      )}
    >
      <Heart
        aria-hidden="true"
        className={cn("size-[18px] transition-colors duration-300", saved && "fill-champagne-deep text-champagne-deep")}
      />
    </button>
  );
}
