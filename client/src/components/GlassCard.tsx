import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: "purple" | "cyan" | "pink";
  hover?: boolean;
}

export default function GlassCard({
  children,
  className,
  glowColor = "purple",
  hover = true,
}: GlassCardProps) {
  const glowColors = {
    purple: "hover:shadow-[0_0_30px_rgba(187,134,252,0.3)]",
    cyan: "hover:shadow-[0_0_30px_rgba(3,218,198,0.3)]",
    pink: "hover:shadow-[0_0_30px_rgba(207,102,121,0.3)]",
  };

  const borderColors = {
    purple: "border-neon-purple/20 hover:border-neon-purple/50",
    cyan: "border-neon-cyan/20 hover:border-neon-cyan/50",
    pink: "border-neon-pink/20 hover:border-neon-pink/50",
  };

  return (
    <div
      className={cn(
        "relative rounded-xl border bg-white/5 backdrop-blur-lg p-6",
        "transition-all duration-300 ease-out",
        borderColors[glowColor],
        hover && [
          "hover:-translate-y-2",
          glowColors[glowColor],
        ],
        className
      )}
      data-testid="glass-card"
    >
      {children}
    </div>
  );
}
