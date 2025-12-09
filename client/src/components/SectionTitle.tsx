import { cn } from "@/lib/utils";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
}

export default function SectionTitle({
  title,
  subtitle,
  className,
  align = "center",
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        "mb-12",
        align === "center" && "text-center",
        className
      )}
    >
      <h2
        className="text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-wide"
        style={{ fontFamily: "var(--font-display)" }}
        data-testid="section-title"
      >
        <span className="bg-gradient-to-r from-neon-purple via-neon-cyan to-neon-pink bg-clip-text text-transparent">
          {title}
        </span>
      </h2>
      {subtitle && (
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
      <div className="mt-4 flex items-center justify-center gap-2">
        <div className="h-px w-12 bg-gradient-to-r from-transparent to-neon-purple" />
        <div className="h-1 w-1 rounded-full bg-neon-purple animate-glow-pulse" />
        <div className="h-px w-24 bg-gradient-to-r from-neon-purple via-neon-cyan to-neon-pink" />
        <div className="h-1 w-1 rounded-full bg-neon-cyan animate-glow-pulse" />
        <div className="h-px w-12 bg-gradient-to-l from-transparent to-neon-pink" />
      </div>
    </div>
  );
}
