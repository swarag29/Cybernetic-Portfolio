import SectionTitle from "./SectionTitle";
import GlassCard from "./GlassCard";
import AnimatedSection from "./AnimatedSection";
import { Award } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const certifications = [
  { name: "Python Programming", variant: "purple" as const },
  { name: "Full Stack Development", variant: "cyan" as const },
  { name: "Data Structures and Algorithms", variant: "pink" as const },
  { name: "JavaScript Programming", variant: "purple" as const },
  { name: "Generative AI", variant: "cyan" as const },
  { name: "Artificial Intelligence & Machine Learning", variant: "pink" as const },
];

export default function CertificationsSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="certifications" className="py-20 px-4 relative" data-testid="certifications-section">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection animation="fadeUp">
          <SectionTitle
            title="Certifications"
            subtitle="Professional credentials and achievements"
          />
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, index) => (
            <AnimatedSection key={cert.name} animation="scale" delay={index * 100}>
              <GlassCard
                glowColor={cert.variant}
                className={cn(
                  "flex items-center gap-4 p-4 cursor-pointer",
                  hoveredIndex === index && "scale-105"
                )}
                hover={true}
              >
                <div
                  className={cn(
                    "p-2 rounded-lg border transition-all duration-300",
                    cert.variant === "purple"
                      ? "bg-neon-purple/20 border-neon-purple/30"
                      : cert.variant === "cyan"
                      ? "bg-neon-cyan/20 border-neon-cyan/30"
                      : "bg-neon-pink/20 border-neon-pink/30",
                    hoveredIndex === index && "animate-glow-pulse"
                  )}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <Award
                    className={cn(
                      "w-5 h-5 transition-transform duration-300",
                      cert.variant === "purple"
                        ? "text-neon-purple"
                        : cert.variant === "cyan"
                        ? "text-neon-cyan"
                        : "text-neon-pink",
                      hoveredIndex === index && "rotate-12"
                    )}
                  />
                </div>
                <span
                  className="text-sm font-medium text-foreground"
                  data-testid={`certification-${index}`}
                >
                  {cert.name}
                </span>
              </GlassCard>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
