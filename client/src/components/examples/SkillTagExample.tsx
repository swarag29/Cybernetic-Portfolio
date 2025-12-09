import SkillTag from "../SkillTag";

export default function SkillTagExample() {
  return (
    <div className="flex flex-wrap gap-3 p-6 bg-background">
      <SkillTag name="Python" variant="purple" />
      <SkillTag name="JavaScript" variant="cyan" />
      <SkillTag name="Cybersecurity" variant="pink" />
      <SkillTag name="Machine Learning" variant="purple" />
      <SkillTag name="Web Development" variant="cyan" />
    </div>
  );
}
