import { Code2, Shield, Brain, Cloud, Database, Terminal } from "lucide-react";

const icons = [
  { Icon: Code2, delay: 0, x: "10%", y: "20%" },
  { Icon: Shield, delay: 0.5, x: "85%", y: "15%" },
  { Icon: Brain, delay: 1, x: "75%", y: "70%" },
  { Icon: Cloud, delay: 1.5, x: "15%", y: "75%" },
  { Icon: Database, delay: 2, x: "90%", y: "45%" },
  { Icon: Terminal, delay: 2.5, x: "5%", y: "50%" },
];

export default function FloatingIcons() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 2 }}>
      {icons.map(({ Icon, delay, x, y }, index) => (
        <div
          key={index}
          className="absolute animate-float opacity-20"
          style={{
            left: x,
            top: y,
            animationDelay: `${delay}s`,
            animationDuration: `${3 + Math.random() * 2}s`,
          }}
        >
          <Icon className="w-8 h-8 text-neon-purple" />
        </div>
      ))}
    </div>
  );
}
