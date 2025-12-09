import TimelineCard from "../TimelineCard";
import { Briefcase } from "lucide-react";

export default function TimelineCardExample() {
  return (
    <div className="p-6 bg-background max-w-lg">
      <TimelineCard
        title="Software Engineer Intern"
        subtitle="Tech Company"
        date="2023 - Present"
        location="New York, NY"
        description="Working on AI and ML projects"
        icon={<Briefcase className="w-5 h-5 text-neon-purple" />}
        glowColor="purple"
      />
    </div>
  );
}
