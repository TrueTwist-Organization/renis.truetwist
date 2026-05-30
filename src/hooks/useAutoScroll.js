import { useEffect, useRef } from 'react';

/**
 * Auto‑scrolls the page vertically at a constant speed.
 * The scroll pauses when the user hovers over any element (default behavior of the browser).
 * @param {number} speed - Pixels per second (default 30).
 */
export default function useAutoScroll(speed = 30) {
  const requestRef = useRef();
  const previousTimeRef = useRef();
  const pausedRef = useRef(false);

  useEffect(() => {
    const handleMouseEnter = () => { pausedRef.current = true; };
    const handleMouseLeave = () => { pausedRef.current = false; };
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    const step = (time) => {
      if (previousTimeRef.current != undefined && !pausedRef.current) {
        const delta = time - previousTimeRef.current;
        const distance = (speed * delta) / 1000; // px to move
        window.scrollBy(0, distance);
        // If we reached bottom, reset to top for infinite loop
        if (window.innerHeight + window.scrollY >= document.body.scrollHeight) {
          window.scrollTo(0, 0);
        }
      }
      previousTimeRef.current = time;
      requestRef.current = requestAnimationFrame(step);
    };
    requestRef.current = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(requestRef.current);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [speed]);
}
