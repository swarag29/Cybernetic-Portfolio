import TypewriterText from "./TypewriterText";
import NeonButton from "./NeonButton";
import ParticleBackground from "./ParticleBackground";
import FloatingIcons from "./FloatingIcons";
import GlitchText from "./GlitchText";
import { Mail, Linkedin, ChevronDown } from "lucide-react";

export default function HeroSection() {
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-testid="hero-section"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyber-bg via-cyber-surface to-cyber-bg" />
      
      <ParticleBackground />
      <FloatingIcons />
      
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-[100px] animate-glow-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-cyan/20 rounded-full blur-[100px] animate-glow-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-neon-pink/10 rounded-full blur-[80px] animate-glow-pulse" style={{ animationDelay: "0.5s" }} />
      </div>

      <div className="absolute inset-0 opacity-10">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(187,134,252,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(187,134,252,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="mb-6 animate-[fadeIn_1s_ease-out]">
          <span
            className="inline-block px-4 py-2 rounded-full border border-neon-purple/30 bg-neon-purple/10 text-neon-purple text-sm font-mono backdrop-blur-sm hover:bg-neon-purple/20 hover:border-neon-purple/50 transition-all duration-300 cursor-default"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            Welcome to my portfolio
          </span>
        </div>

        <h1
          className="text-5xl md:text-7xl font-bold mb-6 tracking-wider animate-[fadeIn_1s_ease-out_0.2s_both]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          <GlitchText text="SWARAG" className="text-foreground" />{" "}
          <span className="bg-gradient-to-r from-neon-purple via-neon-cyan to-neon-pink bg-clip-text text-transparent animate-gradient-shift bg-[length:200%_200%]">
            M
          </span>
        </h1>

        <h2 className="text-2xl md:text-3xl font-medium text-foreground/80 mb-8 animate-[fadeIn_1s_ease-out_0.4s_both]">
          <TypewriterText
            texts={[
              "Aspiring Computer Science Student",
              "Cybersecurity Enthusiast",
              "AI/ML Developer",
              "Full Stack Developer",
            ]}
            className="text-neon-purple"
          />
        </h2>

        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 animate-[fadeIn_1s_ease-out_0.6s_both]">
          Dynamic professional with expertise in Cloud Computing, Cybersecurity, and Artificial Intelligence.
          Building the future through innovative technology solutions.
        </p>

        <div className="flex flex-wrap justify-center gap-4 animate-[fadeIn_1s_ease-out_0.8s_both]">
          <NeonButton variant="purple" href="mailto:swaragmuralidharan@gmail.com">
            <Mail className="w-4 h-4 mr-2" />
            Get In Touch
          </NeonButton>
          <NeonButton variant="outline" href="https://linkedin.com/in/swaragmuralidharan">
            <Linkedin className="w-4 h-4 mr-2" />
            LinkedIn
          </NeonButton>
        </div>
      </div>

      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-neon-purple animate-bounce cursor-pointer hover:text-neon-cyan transition-colors duration-300"
        aria-label="Scroll to about section"
        data-testid="scroll-down-button"
      >
        <ChevronDown className="w-8 h-8" />
      </button>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
