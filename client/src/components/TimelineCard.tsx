import GlassCard from "./GlassCard";
import { Calendar, MapPin } from "lucide-react";

interface TimelineCardProps {
  title: string;
  subtitle: string;
  date: string;
  location?: string;
  description?: string;
  glowColor?: "purple" | "cyan" | "pink";
  icon?: React.ReactNode;
}

export default function TimelineCard({
  title,
  subtitle,
  date,
  location,
  description,
  glowColor = "purple",
  icon,
}: TimelineCardProps) {
  return (
    <div className="relative pl-8 pb-8 last:pb-0">
      <div className="absolute left-0 top-0 w-px h-full bg-gradient-to-b from-neon-purple via-neon-cyan to-neon-pink opacity-30" />
      
      <div className="absolute left-0 top-2 -translate-x-1/2 w-3 h-3 rounded-full bg-neon-purple border-2 border-background shadow-[0_0_10px_rgba(187,134,252,0.5)]" />

      <GlassCard glowColor={glowColor} className="ml-4">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
          <div className="flex items-start gap-3">
            {icon && (
              <div className="p-2 rounded-lg bg-neon-purple/10 border border-neon-purple/20">
                {icon}
              </div>
            )}
            <div>
              <h3
                className="text-lg font-bold text-foreground"
                style={{ fontFamily: "var(--font-display)" }}
                data-testid="timeline-title"
              >
                {title}
              </h3>
              <p className="text-neon-cyan text-sm" style={{ fontFamily: "var(--font-mono)" }}>
                {subtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-1 text-right text-sm text-muted-foreground">
            <div className="flex items-center gap-1 justify-end">
              <Calendar className="w-4 h-4" />
              <span>{date}</span>
            </div>
            {location && (
              <div className="flex items-center gap-1 justify-end">
                <MapPin className="w-4 h-4" />
                <span>{location}</span>
              </div>
            )}
          </div>
        </div>

        {description && (
          <p className="text-muted-foreground text-sm leading-relaxed">
            {description}
          </p>
        )}
      </GlassCard>
    </div>
  );
}
