import { useState, useEffect, useCallback } from "react";

export default function TypingEffect({ strings, typingSpeed = 100, deletingSpeed = 60, pauseTime = 2000 }) {
  const [displayText, setDisplayText] = useState("");
  const [stringIndex, setStringIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const tick = useCallback(() => {
    const currentString = strings[stringIndex];

    if (!isDeleting) {
      // Typing
      if (charIndex < currentString.length) {
        setDisplayText(currentString.slice(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
        return typingSpeed;
      } else {
        // Pause at end of string
        setIsDeleting(true);
        return pauseTime;
      }
    } else {
      // Deleting
      if (charIndex > 0) {
        setDisplayText(currentString.slice(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);
        return deletingSpeed;
      } else {
        setIsDeleting(false);
        setStringIndex((prev) => (prev + 1) % strings.length);
        return typingSpeed;
      }
    }
  }, [charIndex, isDeleting, stringIndex, strings, typingSpeed, deletingSpeed, pauseTime]);

  useEffect(() => {
    const delay = tick();
    const timeout = setTimeout(() => {
      // Trigger re-render by calling tick indirectly through state changes
    }, delay);

    return () => clearTimeout(timeout);
  }, [tick]);

  // Separate effect for the actual ticking
  useEffect(() => {
    const currentString = strings[stringIndex];
    let timeout;

    if (!isDeleting) {
      if (charIndex < currentString.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentString.slice(0, charIndex + 1));
          setCharIndex((prev) => prev + 1);
        }, typingSpeed);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, pauseTime);
      }
    } else {
      if (charIndex > 0) {
        timeout = setTimeout(() => {
          setDisplayText(currentString.slice(0, charIndex - 1));
          setCharIndex((prev) => prev - 1);
        }, deletingSpeed);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(false);
          setStringIndex((prev) => (prev + 1) % strings.length);
        }, typingSpeed);
      }
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, stringIndex, strings, typingSpeed, deletingSpeed, pauseTime]);

  return (
    <span className="inline-flex items-baseline">
      <span>{displayText}</span>
      <span className="typing-cursor" />
    </span>
  );
}
