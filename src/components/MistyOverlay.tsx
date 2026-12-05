import React, { useEffect, useState } from 'react';

export const MistyOverlay: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Top Scroll Progress Mist Bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none bg-transparent"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-[#4A6B82] via-[#F59E0B] to-[#F59E0B] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Ambient Drifting Highland Mist Layers */}
      <div
        className="fixed inset-0 pointer-events-none z-[1] overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute -inset-x-24 -top-24 h-[55vh] rounded-full blur-3xl animate-mist-slow"
          style={{
            background:
              'radial-gradient(ellipse at 30% 40%, rgba(74, 107, 130, 0.24) 0%, rgba(27, 42, 56, 0) 70%)',
          }}
        />
        <div
          className="absolute -inset-x-24 bottom-0 h-[50vh] rounded-full blur-3xl animate-mist-reverse"
          style={{
            background:
              'radial-gradient(ellipse at 70% 60%, rgba(148, 178, 198, 0.16) 0%, rgba(27, 42, 56, 0) 72%)',
          }}
        />
      </div>
    </>
  );
};
