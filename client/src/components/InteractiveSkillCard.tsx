import { useState } from "react";
import { cn } from "@/lib/utils";

interface InteractiveSkillCardProps {
  name: string;
  level: number;
  icon?: React.ReactNode;
  variant?: "purple" | "cyan" | "pink";
}

export default function InteractiveSkillCard({
  name,
  level,
  icon,
  variant = "purple",
}: InteractiveSkillCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [animatedLevel, setAnimatedLevel] = useState(0);

  const variantStyles = {
    purple: {
      border: "border-neon-purple/30 hover:border-neon-purple",
      glow: "hover:shadow-[0_0_30px_rgba(187,134,252,0.4)]",
      bar: "from-neon-purple to-neon-purple/60",
      text: "text-neon-purple",
      bg: "bg-neon-purple/10",
    },
    cyan: {
      border: "border-neon-cyan/30 hover:border-neon-cyan",
      glow: "hover:shadow-[0_0_30px_rgba(3,218,198,0.4)]",
      bar: "from-neon-cyan to-neon-cyan/60",
      text: "text-neon-cyan",
      bg: "bg-neon-cyan/10",
    },
    pink: {
      border: "border-neon-pink/30 hover:border-neon-pink",
      glow: "hover:shadow-[0_0_30px_rgba(207,102,121,0.4)]",
      bar: "from-neon-pink to-neon-pink/60",
      text: "text-neon-pink",
      bg: "bg-neon-pink/10",
    },
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    let current = 0;
    const increment = level / 20;
    const timer = setInterval(() => {
      current += increment;
      if (current >= level) {
        setAnimatedLevel(level);
        clearInterval(timer);
      } else {
        setAnimatedLevel(Math.round(current));
      }
    }, 30);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setAnimatedLevel(0);
  };

  return (
    <div
      className={cn(
        "relative p-4 rounded-xl border bg-white/5 backdrop-blur-lg",
        "transition-all duration-300 cursor-pointer",
        "transform hover:-translate-y-1 hover:scale-[1.02]",
        variantStyles[variant].border,
        variantStyles[variant].glow
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      data-testid={`skill-card-${name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex items-center gap-3 mb-3">
        {icon && (
          <div className={cn("p-2 rounded-lg", variantStyles[variant].bg)}>
            {icon}
          </div>
        )}
        <div className="flex-1">
          <h4 className="font-semibold text-foreground text-sm">{name}</h4>
          <span className={cn("text-xs font-mono", variantStyles[variant].text)}>
            {isHovered ? `${animatedLevel}%` : "Hover to reveal"}
          </span>
        </div>
      </div>

      <div className="h-2 rounded-full bg-muted overflow-hidden">
        <div
          className={cn(
            "h-full rounded-full bg-gradient-to-r transition-all duration-500 ease-out",
            variantStyles[variant].bar
          )}
          style={{ width: isHovered ? `${animatedLevel}%` : "0%" }}
        />
      </div>

      {isHovered && (
        <div
          className={cn(
            "absolute -top-1 -right-1 w-3 h-3 rounded-full animate-ping",
            variant === "purple" ? "bg-neon-purple" : variant === "cyan" ? "bg-neon-cyan" : "bg-neon-pink"
          )}
        />
      )}
    </div>
  );
}
