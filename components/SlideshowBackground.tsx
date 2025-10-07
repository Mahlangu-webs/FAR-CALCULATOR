import React, { useState, useEffect } from 'react';

interface SlideshowBackgroundProps {
  images: string[];
}

const SLIDE_DURATION = 7000; // 7 seconds per slide
const FADE_DURATION = 1500; // 1.5 second fade

export const SlideshowBackground: React.FC<SlideshowBackgroundProps> = ({ images }) => {
  const [slideCounter, setSlideCounter] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;

    const interval = setInterval(() => {
      setSlideCounter((prevCounter) => prevCounter + 1);
    }, SLIDE_DURATION);

    return () => clearInterval(interval);
  }, [images.length]);
  
  const currentIndex = slideCounter % images.length;
  // Alternate between two identical animations to force a restart
  const animationName = slideCounter % 2 === 0 ? 'kenburns' : 'kenburns-alt';

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-slate-800" aria-hidden="true">
      {images.map((image, index) => {
        const isActive = index === currentIndex;
        return (
          <div
            key={index}
            className="absolute inset-0 bg-cover bg-center transition-opacity"
            style={{
              backgroundImage: `url(${image})`,
              opacity: isActive ? 1 : 0,
              filter: 'blur(2px)',
              animation: isActive ? `${animationName} ${SLIDE_DURATION + 2000}ms ease-out forwards` : 'none',
              transitionDuration: `${FADE_DURATION}ms`,
            }}
          />
        );
      })}
    </div>
  );
};
