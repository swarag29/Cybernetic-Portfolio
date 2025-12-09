import TypewriterText from "../TypewriterText";

export default function TypewriterTextExample() {
  return (
    <div className="p-6 bg-background">
      <h1 className="text-3xl font-bold text-foreground" style={{ fontFamily: "var(--font-display)" }}>
        I am a{" "}
        <TypewriterText
          texts={[
            "Computer Science Student",
            "Cybersecurity Enthusiast",
            "AI/ML Developer",
            "Web Developer",
          ]}
          className="text-neon-purple"
        />
      </h1>
    </div>
  );
}
