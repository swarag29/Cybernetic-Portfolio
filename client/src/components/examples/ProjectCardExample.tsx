import ProjectCard from "../ProjectCard";

export default function ProjectCardExample() {
  return (
    <div className="p-6 bg-background max-w-md">
      <ProjectCard
        title="Veryifeye"
        description="Real-time, on-device system that instantly detects whether any image or video is real or AI-generated."
        tags={["AI", "Machine Learning", "Python"]}
        glowColor="purple"
      />
    </div>
  );
}
