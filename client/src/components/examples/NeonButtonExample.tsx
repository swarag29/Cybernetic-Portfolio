import NeonButton from "../NeonButton";

export default function NeonButtonExample() {
  return (
    <div className="flex flex-wrap gap-4 p-6 bg-background">
      <NeonButton variant="purple">Purple Neon</NeonButton>
      <NeonButton variant="cyan">Cyan Neon</NeonButton>
      <NeonButton variant="pink">Pink Neon</NeonButton>
      <NeonButton variant="outline">Outline</NeonButton>
    </div>
  );
}
