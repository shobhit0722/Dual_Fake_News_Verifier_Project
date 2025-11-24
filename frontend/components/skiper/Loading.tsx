import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface LoadingProps {
  text: string;
}

export function Loading({ text }: LoadingProps) {
  const lettersRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    lettersRef.current = lettersRef.current.slice(0, text.length);

    gsap.fromTo(
      lettersRef.current,
      {
        opacity: 0.3,
        y: -2,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power1.inOut',
        repeat: -1,
        yoyo: true,
      }
    );
  }, [text]);

  return (
    <div className="flex">
      {text.split('').map((letter, index) => (
        <div
          key={index}
          ref={(el) => {
            if (el) lettersRef.current[index] = el;
          }}
          className="font-semibold"
        >
          {letter === ' ' ? '\u00A0' : letter}
        </div>
      ))}
    </div>
  );
}