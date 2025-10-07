import React, { useState, useEffect } from 'react';

interface TypingTextProps {
  text: string | string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  initialDelay?: number;
  pauseDuration?: number;
  loop?: boolean;
  className?: string;
  showCursor?: boolean;
  cursorCharacter?: string;
  cursorBlinkDuration?: number;
  cursorClassName?: string;
}

const TypingText: React.FC<TypingTextProps> = ({
  text,
  typingSpeed = 50,
  deletingSpeed = 30,
  initialDelay = 0,
  pauseDuration = 2000,
  loop = true,
  className = '',
  showCursor = true,
  cursorCharacter = '|',
  cursorBlinkDuration = 0.5,
  cursorClassName = '',
}) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [showCursorBlink, setShowCursorBlink] = useState(true);

  const texts = Array.isArray(text) ? text : [text];
  const currentText = texts[currentIndex];

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (isPaused) {
        setIsPaused(false);
        return;
      }

      if (!isDeleting) {
        // Typing
        setDisplayText(currentText.slice(0, displayText.length + 1));
        if (displayText.length + 1 === currentText.length) {
          if (!loop && currentIndex === texts.length - 1) return;
          setIsPaused(true);
          setTimeout(() => setIsDeleting(true), pauseDuration);
        }
      } else {
        // Deleting
        setDisplayText(currentText.slice(0, displayText.length - 1));
        if (displayText.length - 1 === 0) {
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % texts.length);
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, isPaused, currentIndex, currentText, texts, typingSpeed, deletingSpeed, pauseDuration, loop]);

  useEffect(() => {
    if (showCursor) {
      const blinkInterval = setInterval(() => {
        setShowCursorBlink((prev) => !prev);
      }, cursorBlinkDuration * 1000);
      return () => clearInterval(blinkInterval);
    }
  }, [showCursor, cursorBlinkDuration]);

  return (
    <span className={className}>
      {displayText}
      {showCursor && (
        <span
          className={`${cursorClassName} ${showCursorBlink ? 'opacity-100' : 'opacity-0'} transition-opacity`}
        >
          {cursorCharacter}
        </span>
      )}
    </span>
  );
};

export default TypingText;