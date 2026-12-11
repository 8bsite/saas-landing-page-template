'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** The footer element, marked data-paused while it is off screen: its CSS pauses the drawn wordmark then. */
export default function FooterSection(props: ComponentProps<'footer'>) {
  const ref = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(true);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!('IntersectionObserver' in window)) { setPaused(false); return; }
    const observer = new IntersectionObserver(([entry]) => { if (entry) setPaused(!entry.isIntersecting); });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <footer ref={ref} {...props} data-paused={paused ? '' : undefined} />;
}
