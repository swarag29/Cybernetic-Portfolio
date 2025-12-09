import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface SkillTagProps {
  name: string;
  variant?: "purple" | "cyan" | "pink";
  className?: string;
}

export default function SkillTag({ name, variant = "purple", className }: SkillTagProps) {
  const variantStyles = {
    purple: "border-neon-purple/50 text-neon-purple hover:bg-neon-purple/20 hover:shadow-[0_0_15px_rgba(187,134,252,0.4)]",
    cyan: "border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/20 hover:shadow-[0_0_15px_rgba(3,218,198,0.4)]",
    pink: "border-neon-pink/50 text-neon-pink hover:bg-neon-pink/20 hover:shadow-[0_0_15px_rgba(207,102,121,0.4)]",
  };

  return (
    <Badge
      variant="outline"
      className={cn(
        "px-4 py-2 text-sm font-mono bg-transparent backdrop-blur-sm",
        "transition-all duration-300 cursor-default",
        "hover:animate-float",
        variantStyles[variant],
        className
      )}
      style={{ fontFamily: "var(--font-mono)" }}
      data-testid={`skill-tag-${name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      {name}
    </Badge>
  );
}
