import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export default function BackgroundGrid() {
  const { scrollY } = useScroll();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(true);

  // Parallax effect on backgrounds based on scroll
  const backgroundY = useTransform(scrollY, [0, 1000], [0, -150]);
  const secondaryY = useTransform(scrollY, [0, 1000], [0, 100]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth >= 768) {
        setMousePos({
          x: (e.clientX / window.innerWidth - 0.5) * 40,
          y: (e.clientY / window.innerHeight - 0.5) * 40,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div 
      style={{
        background: 'radial-gradient(circle at 80% 20%, #1a1a2e 0%, transparent 50%), radial-gradient(circle at 20% 80%, #0f172a 0%, transparent 50%), #050505'
      }}
      className="fixed inset-0 -z-50 overflow-hidden select-none pointer-events-none"
    >
      {/* Dynamic Digital Grid */}
      <motion.div
        style={{
          y: backgroundY,
          x: !isMobile ? mousePos.x * 0.4 : 0,
        }}
        className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"
      />

      {/* Cyberpunk Neon Glow Blobs */}
      <motion.div
        style={{
          y: backgroundY,
          x: !isMobile ? mousePos.x * 0.8 : 0,
        }}
        className="absolute top-[-102px] left-[-10%] w-[50%] aspect-square rounded-full bg-blue-600/10 blur-[120px] mix-blend-screen"
        animate={{
          scale: [1, 1.1, 0.95, 1],
          opacity: [0.7, 0.9, 0.8, 0.7],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        style={{
          y: secondaryY,
          x: !isMobile ? -mousePos.x * 0.6 : 0,
        }}
        className="absolute bottom-[-20%] right-[-10%] w-[55%] aspect-square rounded-full bg-blue-500/8 blur-[130px] mix-blend-screen"
        animate={{
          scale: [1, 0.9, 1.1, 1],
          opacity: [0.6, 0.8, 0.7, 0.6],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
      />

      <motion.div
        style={{
          y: backgroundY,
          x: !isMobile ? mousePos.x * 0.3 : 0,
        }}
        className="absolute top-[40%] left-[30%] w-[40%] aspect-square rounded-full bg-indigo-500/5 blur-[140px] mix-blend-screen"
        animate={{
          scale: [1.1, 0.95, 1.05, 1.1],
          opacity: [0.4, 0.6, 0.5, 0.4],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 4,
        }}
      />

      {/* Subtle Digital Scanline Noise */}
      <div className="absolute inset-0 bg-scanlines bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[size:100%_4px] pointer-events-none opacity-[0.03]" />
    </div>
  );
}
