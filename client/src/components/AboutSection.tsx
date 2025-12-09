import SectionTitle from "./SectionTitle";
import GlassCard from "./GlassCard";
import AnimatedSection from "./AnimatedSection";
import { Mail, Phone, MapPin, Linkedin, User } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function AboutSection() {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "swaragmuralidharan@gmail.com",
      href: "mailto:swaragmuralidharan@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 6382636801",
      href: "tel:+916382636801",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Palakkad, Kerala",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "swaragmuralidharan",
      href: "https://linkedin.com/in/swaragmuralidharan",
    },
  ];

  return (
    <section id="about" className="py-20 px-4 relative" data-testid="about-section">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection animation="fadeUp">
          <SectionTitle
            title="About Me"
            subtitle="Get to know me better"
          />
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8">
          <AnimatedSection animation="fadeLeft" delay={100}>
            <GlassCard glowColor="purple" className="h-full">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 rounded-lg bg-neon-purple/20 border border-neon-purple/30 animate-glow-pulse">
                  <User className="w-6 h-6 text-neon-purple" />
                </div>
                <div>
                  <h3
                    className="text-2xl font-bold text-foreground"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    SWARAG M
                  </h3>
                  <p className="text-neon-cyan font-mono text-sm" style={{ fontFamily: "var(--font-mono)" }}>
                    Computer Science Student
                  </p>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed">
                Dynamic professional with a Diploma in Cloud Computing and Cyber Security from 
                JB International Skill Park. Proven expertise in cybersecurity and web development, 
                complemented by strong teamwork skills. Actively contributed as a Cadet in the 
                National Service Scheme, enhancing leadership abilities and fostering collaboration 
                in diverse environments.
              </p>
            </GlassCard>
          </AnimatedSection>

          <AnimatedSection animation="fadeRight" delay={200}>
            <GlassCard glowColor="cyan" className="h-full">
              <h3
                className="text-xl font-bold text-foreground mb-6"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Contact Information
              </h3>

              <div className="space-y-4">
                {contactInfo.map((item) => (
                  <div
                    key={item.label}
                    className={cn(
                      "flex items-center gap-4 p-3 rounded-lg transition-all duration-300 cursor-pointer",
                      hoveredItem === item.label
                        ? "bg-neon-cyan/10 translate-x-2"
                        : "hover:bg-muted/50"
                    )}
                    onMouseEnter={() => setHoveredItem(item.label)}
                    onMouseLeave={() => setHoveredItem(null)}
                  >
                    <div className={cn(
                      "p-2 rounded-lg border transition-all duration-300",
                      hoveredItem === item.label
                        ? "bg-neon-cyan/20 border-neon-cyan shadow-[0_0_15px_rgba(3,218,198,0.3)]"
                        : "bg-neon-cyan/10 border-neon-cyan/20"
                    )}>
                      <item.icon className="w-5 h-5 text-neon-cyan" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="text-foreground hover:text-neon-cyan transition-colors"
                          data-testid={`contact-${item.label.toLowerCase()}`}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-foreground" data-testid={`contact-${item.label.toLowerCase()}`}>
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
