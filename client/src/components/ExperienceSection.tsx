import SectionTitle from "./SectionTitle";
import TimelineCard from "./TimelineCard";
import AnimatedSection from "./AnimatedSection";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    title: "AI/ML Internship",
    subtitle: "Cynosylix Technology",
    date: "2023",
    location: "Ernakulam, Kerala",
    description:
      "Completed internship in the AI and ML department, gaining practical experience. Developed a vehicle classifier from scratch and worked with various machine learning models.",
    glowColor: "purple" as const,
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 px-4 relative" data-testid="experience-section">
      <div className="max-w-3xl mx-auto">
        <AnimatedSection animation="fadeUp">
          <SectionTitle
            title="Experience"
            subtitle="My professional journey"
          />
        </AnimatedSection>

        <div className="relative">
          {experiences.map((exp, index) => (
            <AnimatedSection key={exp.title} animation="fadeLeft" delay={index * 150}>
              <TimelineCard
                {...exp}
                icon={<Briefcase className="w-5 h-5 text-neon-purple" />}
              />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
