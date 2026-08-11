import { Suspense, useEffect, useRef, useState } from 'react';

export default function LazySection({ importFunc, fallback = null }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [Component, setComponent] = useState(null);

  useEffect(() => {
    if (!ref.current || isVisible) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (isVisible && !Component) {
      importFunc().then((mod) => setComponent(() => mod.default));
    }
  }, [isVisible, Component, importFunc]);

  return (
    <div ref={ref}>
      {Component ? (
        <Suspense fallback={fallback}>{<Component />}</Suspense>
      ) : (
        fallback
      )}
    </div>
  );
}
