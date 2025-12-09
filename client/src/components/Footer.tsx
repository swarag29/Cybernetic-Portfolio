import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-border/30" data-testid="footer">
      <div className="max-w-6xl mx-auto text-center">
        <div className="flex items-center justify-center gap-2 text-muted-foreground text-sm">
          <span>Built with</span>
          <Heart className="w-4 h-4 text-neon-pink fill-neon-pink" />
          <span>by</span>
          <span
            className="text-neon-purple font-semibold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            SWARAG M
          </span>
        </div>
        <p className="text-xs text-muted-foreground/60 mt-2">
          Cyberpunk Portfolio 2025
        </p>
      </div>
    </footer>
  );
}
