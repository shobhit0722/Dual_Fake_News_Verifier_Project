import { useState, useEffect, useRef } from 'react';

export function useSmoothStream(targetText: string, speed: number = 2) {
  const [displayText, setDisplayText] = useState('');
  const indexRef = useRef(0);

  useEffect(() => {
    if (!targetText) {
      setDisplayText('');
      indexRef.current = 0;
    }
  }, [targetText]);

  useEffect(() => {
    let animationFrameId: number;

    const animate = () => {
      const currentIndex = indexRef.current;
      
      if (currentIndex < targetText.length) {
        const distance = targetText.length - currentIndex;
        const dynamicSpeed = Math.max(speed, Math.ceil(distance / 50));
        
        const nextIndex = Math.min(currentIndex + dynamicSpeed, targetText.length);
        const nextText = targetText.slice(0, nextIndex);
        
        setDisplayText(nextText);
        indexRef.current = nextIndex;
        
        animationFrameId = requestAnimationFrame(animate);
      } else if (currentIndex > targetText.length) {
        setDisplayText(targetText);
        indexRef.current = targetText.length;
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [targetText, speed]);

  return displayText;
}
