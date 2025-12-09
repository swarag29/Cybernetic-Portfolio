import GlassCard from "./GlassCard";
import SkillTag from "./SkillTag";
import { ExternalLink, Github } from "lucide-react";
import NeonButton from "./NeonButton";

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  glowColor?: "purple" | "cyan" | "pink";
}

export default function ProjectCard({
  title,
  description,
  tags,
  liveUrl,
  githubUrl,
  glowColor = "purple",
}: ProjectCardProps) {
  return (
    <GlassCard glowColor={glowColor} className="h-full flex flex-col">
      <div className="flex-1">
        <h3
          className="text-xl font-bold text-foreground mb-3"
          style={{ fontFamily: "var(--font-display)" }}
          data-testid="project-title"
        >
          {title}
        </h3>
        <p className="text-muted-foreground mb-4 leading-relaxed">
          {description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <SkillTag
              key={tag}
              name={tag}
              variant={glowColor}
              className="text-xs py-1 px-2"
            />
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-4 border-t border-border/50">
        {liveUrl && (
          <NeonButton variant="outline" size="sm" href={liveUrl}>
            <ExternalLink className="w-4 h-4 mr-2" />
            Live Demo
          </NeonButton>
        )}
        {githubUrl && (
          <NeonButton variant="outline" size="sm" href={githubUrl}>
            <Github className="w-4 h-4 mr-2" />
            Code
          </NeonButton>
        )}
      </div>
    </GlassCard>
  );
}
