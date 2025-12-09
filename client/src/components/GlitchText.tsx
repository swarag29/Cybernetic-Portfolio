import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface GlitchTextProps {
  text: string;
  className?: string;
  glitchOnHover?: boolean;
}

export default function GlitchText({ text, className, glitchOnHover = true }: GlitchTextProps) {
  const [isGlitching, setIsGlitching] = useState(false);
  const [displayText, setDisplayText] = useState(text);

  const glitchChars = "!@#$%^&*()_+-=[]{}|;':\",./<>?";

  useEffect(() => {
    if (!isGlitching) {
      setDisplayText(text);
      return;
    }

    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((char, index) => {
            if (index < iteration) {
              return text[index];
            }
            return glitchChars[Math.floor(Math.random() * glitchChars.length)];
          })
          .join("")
      );

      iteration += 1 / 3;

      if (iteration >= text.length) {
        clearInterval(interval);
        setDisplayText(text);
        setIsGlitching(false);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [isGlitching, text]);

  return (
    <span
      className={cn("inline-block cursor-pointer", className)}
      onMouseEnter={() => glitchOnHover && setIsGlitching(true)}
      data-testid="glitch-text"
    >
      {displayText}
    </span>
  );
}
