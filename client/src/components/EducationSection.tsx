import SectionTitle from "./SectionTitle";
import TimelineCard from "./TimelineCard";
import AnimatedSection from "./AnimatedSection";
import { GraduationCap } from "lucide-react";

const education = [
  {
    title: "BSc in Computer Science",
    subtitle: "Sree Narayana Guru College, Coimbatore",
    date: "2023 - 2026",
    location: "Coimbatore, Tamil Nadu",
    description: "Currently pursuing Bachelor's degree in Computer Science with focus on modern computing technologies and software development.",
    glowColor: "cyan" as const,
  },
  {
    title: "Diploma in Cloud Computing, Cyber Security & AI",
    subtitle: "JB International Skill Park",
    date: "Completed",
    location: "Coimbatore",
    description: "Specialized diploma covering Cloud Computing, Cyber Security, and Artificial Intelligence technologies.",
    glowColor: "purple" as const,
  },
];

export default function EducationSection() {
  return (
    <section id="education" className="py-20 px-4 relative" data-testid="education-section">
      <div className="max-w-3xl mx-auto">
        <AnimatedSection animation="fadeUp">
          <SectionTitle
            title="Education"
            subtitle="My academic background"
          />
        </AnimatedSection>

        <div className="relative">
          {education.map((edu, index) => (
            <AnimatedSection key={edu.title} animation="fadeRight" delay={index * 150}>
              <TimelineCard
                {...edu}
                icon={<GraduationCap className="w-5 h-5 text-neon-cyan" />}
              />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
