import SectionTitle from "./SectionTitle";
import ProjectCard from "./ProjectCard";
import AnimatedSection from "./AnimatedSection";

const projects = [
  {
    title: "Veryifeye - Real-Time AI Media Authentication",
    description:
      "Verifeye is a real-time, on-device system that instantly detects whether any image or video is real or AI-generated. It analyzes pixels, noise patterns, and temporal consistency within 100 milliseconds, displaying a clean overlay that tells the user exactly what's real and what's synthetic.",
    tags: ["AI/ML", "Computer Vision", "Python", "Real-time Processing"],
    glowColor: "purple" as const,
  },
  {
    title: "Vehicle Classifier",
    description:
      "Developed during internship at Cynosylix Technology. Built a vehicle classifier from scratch using machine learning models, gaining practical experience in the AI and ML domain.",
    tags: ["Machine Learning", "Python", "Image Classification"],
    glowColor: "cyan" as const,
  },
  {
    title: "Cybersecurity Projects",
    description:
      "Various projects focused on cybersecurity principles, including security audits, vulnerability assessments, and secure coding practices developed during diploma studies.",
    tags: ["Cybersecurity", "Cloud Security", "Ethical Hacking"],
    glowColor: "pink" as const,
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-4 relative" data-testid="projects-section">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection animation="fadeUp">
          <SectionTitle
            title="Featured Projects"
            subtitle="Some of the work I'm most proud of"
          />
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <AnimatedSection
              key={project.title}
              animation="fadeUp"
              delay={index * 150}
            >
              <ProjectCard {...project} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
