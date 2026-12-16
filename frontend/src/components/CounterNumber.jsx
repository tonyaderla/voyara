import { useState, useEffect, useRef } from 'react';

// 💡 CONCEPT: Counter component that rolls numbers up smoothly when scrolled into view
function CounterNumber({ end = 100, duration = 1500, prefix = '', suffix = '', decimals = 0 }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const hasAnimated = useRef(false); // Ensures it only animates once per visit

  useEffect(() => {
    // 💡 THE BROWSER MOTION DETECTOR: IntersectionObserver
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        // When element is visible on the screen and hasn't animated yet:
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          const startTime = performance.now();

          // 💡 Smooth 60fps easing function
          const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing formula (easeOutExpo): fast start, smooth gentle stop
            const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            const currentVal = easeProgress * end;

            setCount(currentVal);

            if (progress < 1) {
              requestAnimationFrame(animate); // Keep rolling next frame
            } else {
              setCount(end); // Lock on exact final number
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 } // Triggers when 30% of the box is visible on screen
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <span ref={elementRef}>
      {prefix}
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default CounterNumber;