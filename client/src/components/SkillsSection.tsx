import SectionTitle from "./SectionTitle";
import InteractiveSkillCard from "./InteractiveSkillCard";
import AnimatedSection from "./AnimatedSection";
import { Code2, Shield, Brain, Cloud, Users, Database, Globe, Cpu, Layers } from "lucide-react";

const skills = [
  { name: "Python", level: 85, variant: "purple" as const, icon: <Code2 className="w-5 h-5 text-neon-purple" /> },
  { name: "Java", level: 75, variant: "cyan" as const, icon: <Code2 className="w-5 h-5 text-neon-cyan" /> },
  { name: "JavaScript", level: 80, variant: "pink" as const, icon: <Code2 className="w-5 h-5 text-neon-pink" /> },
  { name: "Cybersecurity", level: 90, variant: "purple" as const, icon: <Shield className="w-5 h-5 text-neon-purple" /> },
  { name: "Artificial Intelligence", level: 85, variant: "cyan" as const, icon: <Brain className="w-5 h-5 text-neon-cyan" /> },
  { name: "Machine Learning", level: 80, variant: "pink" as const, icon: <Cpu className="w-5 h-5 text-neon-pink" /> },
  { name: "Web Development", level: 85, variant: "purple" as const, icon: <Globe className="w-5 h-5 text-neon-purple" /> },
  { name: "Cloud Computing", level: 75, variant: "cyan" as const, icon: <Cloud className="w-5 h-5 text-neon-cyan" /> },
  { name: "Data Structures", level: 80, variant: "pink" as const, icon: <Database className="w-5 h-5 text-neon-pink" /> },
  { name: "Full Stack Dev", level: 78, variant: "purple" as const, icon: <Layers className="w-5 h-5 text-neon-purple" /> },
  { name: "Generative AI", level: 70, variant: "cyan" as const, icon: <Brain className="w-5 h-5 text-neon-cyan" /> },
  { name: "Team Collaboration", level: 95, variant: "pink" as const, icon: <Users className="w-5 h-5 text-neon-pink" /> },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 px-4 relative" data-testid="skills-section">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-purple to-transparent" />
        <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-neon-cyan to-transparent" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <AnimatedSection animation="fadeUp">
          <SectionTitle
            title="Skills & Technologies"
            subtitle="Hover over each skill to reveal proficiency level"
          />
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {skills.map((skill, index) => (
            <AnimatedSection
              key={skill.name}
              animation="scale"
              delay={index * 50}
            >
              <InteractiveSkillCard
                name={skill.name}
                level={skill.level}
                variant={skill.variant}
                icon={skill.icon}
              />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
