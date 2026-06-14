import { Heart } from "lucide-react";

export function AppFooter() {
  return (
    <footer className="py-4 text-center">
      <p className="text-[11px] text-muted-foreground inline-flex items-center gap-1">
        Created with <Heart className="h-3 w-3 text-destructive fill-current" /> by JIJJI
      </p>
    </footer>
  );
}
