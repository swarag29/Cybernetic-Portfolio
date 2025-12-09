import SectionTitle from "./SectionTitle";
import GlassCard from "./GlassCard";
import NeonButton from "./NeonButton";
import AnimatedSection from "./AnimatedSection";
import { Mail, Phone, MapPin, Linkedin, Send, Sparkles } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function ContactSection() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section id="contact" className="py-20 px-4 relative" data-testid="contact-section">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-neon-purple/30 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-cyan/30 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <AnimatedSection animation="fadeUp">
          <SectionTitle
            title="Get In Touch"
            subtitle="Let's build something amazing together"
          />
        </AnimatedSection>

        <AnimatedSection animation="scale" delay={200}>
          <GlassCard
            glowColor="purple"
            className={cn(
              "text-center p-8 md:p-12 transition-all duration-500",
              isHovered && "shadow-[0_0_50px_rgba(187,134,252,0.3)]"
            )}
            hover={false}
          >
            <div
              className="max-w-2xl mx-auto"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div className="flex justify-center mb-6">
                <div className={cn(
                  "p-4 rounded-full bg-neon-purple/20 border border-neon-purple/30 transition-all duration-500",
                  isHovered && "animate-glow-pulse shadow-[0_0_30px_rgba(187,134,252,0.5)]"
                )}>
                  <Sparkles className={cn(
                    "w-8 h-8 text-neon-purple transition-transform duration-500",
                    isHovered && "rotate-180"
                  )} />
                </div>
              </div>

              <p className="text-lg text-muted-foreground mb-8">
                I'm currently looking for new opportunities and collaborations. 
                Whether you have a project in mind or just want to say hi, 
                I'd love to hear from you!
              </p>

              <div className="flex flex-wrap justify-center gap-6 mb-8">
                <a
                  href="mailto:swaragmuralidharan@gmail.com"
                  className="flex items-center gap-2 text-muted-foreground hover:text-neon-purple transition-all duration-300 hover:scale-105"
                  data-testid="contact-email-link"
                >
                  <Mail className="w-5 h-5" />
                  <span>swaragmuralidharan@gmail.com</span>
                </a>
                <a
                  href="tel:+916382636801"
                  className="flex items-center gap-2 text-muted-foreground hover:text-neon-cyan transition-all duration-300 hover:scale-105"
                  data-testid="contact-phone-link"
                >
                  <Phone className="w-5 h-5" />
                  <span>+91 6382636801</span>
                </a>
              </div>

              <div className="flex flex-wrap justify-center gap-2 mb-8 text-muted-foreground">
                <MapPin className="w-5 h-5" />
                <span>Palakkad, Kerala, India</span>
              </div>

              <div className="flex flex-wrap justify-center gap-4">
                <NeonButton variant="purple" href="mailto:swaragmuralidharan@gmail.com">
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </NeonButton>
                <NeonButton variant="cyan" href="https://linkedin.com/in/swaragmuralidharan">
                  <Linkedin className="w-4 h-4 mr-2" />
                  Connect on LinkedIn
                </NeonButton>
              </div>
            </div>
          </GlassCard>
        </AnimatedSection>
      </div>
    </section>
  );
}
