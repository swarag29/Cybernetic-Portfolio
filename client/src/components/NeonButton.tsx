import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface NeonButtonProps {
  children: React.ReactNode;
  variant?: "purple" | "cyan" | "pink" | "outline";
  size?: "default" | "sm" | "lg";
  className?: string;
  onClick?: () => void;
  href?: string;
}

export default function NeonButton({
  children,
  variant = "purple",
  size = "default",
  className,
  onClick,
  href,
}: NeonButtonProps) {
  const variantStyles = {
    purple: "bg-neon-purple text-black hover:shadow-[0_0_25px_rgba(187,134,252,0.5)] border-neon-purple",
    cyan: "bg-neon-cyan text-black hover:shadow-[0_0_25px_rgba(3,218,198,0.5)] border-neon-cyan",
    pink: "bg-neon-pink text-white hover:shadow-[0_0_25px_rgba(207,102,121,0.5)] border-neon-pink",
    outline: "bg-transparent text-neon-purple border-neon-purple hover:bg-neon-purple/10 hover:shadow-[0_0_25px_rgba(187,134,252,0.3)]",
  };

  const content = (
    <Button
      size={size}
      onClick={onClick}
      className={cn(
        "font-semibold transition-all duration-300 border",
        "backdrop-blur-sm",
        variantStyles[variant],
        className
      )}
      style={{ fontFamily: "var(--font-display)" }}
      data-testid="neon-button"
    >
      {children}
    </Button>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return content;
}
