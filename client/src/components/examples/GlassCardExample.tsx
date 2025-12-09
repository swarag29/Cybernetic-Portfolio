import GlassCard from "../GlassCard";

export default function GlassCardExample() {
  return (
    <div className="flex gap-6 p-6 bg-background">
      <GlassCard glowColor="purple">
        <h3 className="text-lg font-semibold text-foreground">Purple Glow</h3>
        <p className="text-muted-foreground mt-2">Glassmorphism card with hover effects</p>
      </GlassCard>
      <GlassCard glowColor="cyan">
        <h3 className="text-lg font-semibold text-foreground">Cyan Glow</h3>
        <p className="text-muted-foreground mt-2">Glassmorphism card with hover effects</p>
      </GlassCard>
      <GlassCard glowColor="pink">
        <h3 className="text-lg font-semibold text-foreground">Pink Glow</h3>
        <p className="text-muted-foreground mt-2">Glassmorphism card with hover effects</p>
      </GlassCard>
    </div>
  );
}
