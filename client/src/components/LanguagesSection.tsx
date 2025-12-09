import SectionTitle from "./SectionTitle";
import GlassCard from "./GlassCard";
import { Globe } from "lucide-react";

const languages = [
  { name: "Tamil", level: "Native", percentage: 100 },
  { name: "Malayalam", level: "Fluent", percentage: 90 },
  { name: "English", level: "Bilingual", percentage: 85 },
];

export default function LanguagesSection() {
  return (
    <section id="languages" className="py-20 px-4 relative" data-testid="languages-section">
      <div className="max-w-3xl mx-auto">
        <SectionTitle
          title="Languages"
          subtitle="Communication abilities"
        />

        <div className="grid sm:grid-cols-3 gap-6">
          {languages.map((lang, index) => (
            <GlassCard
              key={lang.name}
              glowColor={index === 0 ? "purple" : index === 1 ? "cyan" : "pink"}
              className="text-center"
            >
              <div
                className={`inline-flex p-3 rounded-full mb-4 ${
                  index === 0
                    ? "bg-neon-purple/20"
                    : index === 1
                    ? "bg-neon-cyan/20"
                    : "bg-neon-pink/20"
                }`}
              >
                <Globe
                  className={`w-6 h-6 ${
                    index === 0
                      ? "text-neon-purple"
                      : index === 1
                      ? "text-neon-cyan"
                      : "text-neon-pink"
                  }`}
                />
              </div>
              <h3
                className="text-lg font-bold text-foreground mb-1"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {lang.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-3">{lang.level}</p>
              
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-1000 ${
                    index === 0
                      ? "bg-gradient-to-r from-neon-purple to-neon-purple/60"
                      : index === 1
                      ? "bg-gradient-to-r from-neon-cyan to-neon-cyan/60"
                      : "bg-gradient-to-r from-neon-pink to-neon-pink/60"
                  }`}
                  style={{ width: `${lang.percentage}%` }}
                />
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
