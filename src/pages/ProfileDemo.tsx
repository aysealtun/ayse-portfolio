import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { Sparkles } from 'lucide-react';

interface Skill {
  id: number;
  name: string;
  color: string;
}

const ProfileDemo = () => {
  const navigate = useNavigate();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const title = "Frontend Developer";
  const subtext = "Yüksek performanslı, kullanıcı odaklı ürünler";

  const skills: Skill[] = [
    { id: 1, name: "React", color: "bg-gradient-to-r from-[#C8A2C8] to-[#FFD1DC] text-black" },
    { id: 2, name: "TypeScrıpt", color: "bg-[#007acc] text-white" },
    { id: 3, name: "Taılwınd CSS", color: "bg-white text-black" },
    { id: 4, name: "GSAP", color: "bg-[#88ce02] text-black" }
  ];

  useEffect(() => {
    if (!titleRef.current) return;

    // Split text effect using character spans
    const characters = titleRef.current.querySelectorAll('.char');
    gsap.set(characters, { y: -100, opacity: 0 });

    gsap.to(characters, {
      y: 0,
      opacity: 1,
      stagger: 0.05,
      duration: 1,
      ease: "back.out(1.7)",
      delay: 0.5
    });

    // Floating mesh gradient effect
    gsap.to(".mesh-glow", {
      x: 'random(-50, 50)',
      y: 'random(-50, 50)',
      duration: 5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  }, []);

  const splitText = (text: string) => {
    return text.split("").map((char, i) => (
      <span
        key={i}
        className="char inline-block whitespace-pre bg-gradient-to-r from-[#C8A2C8] via-[#FFD1DC] to-[#C8A2C8] bg-clip-text text-transparent text-shine"
        style={{ filter: 'drop-shadow(0 0 8px rgba(200, 162, 200, 0.3))' }}
      >
        {char}
      </span>
    ));
  };

  return (
    <div ref={containerRef} className="min-h-[85vh] flex flex-col items-center justify-center p-8 text-center bg-transparent w-full relative overflow-hidden">
      {/* Background Depth */}
      <div className="mesh-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C8A2C8]/5 blur-[120px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="mb-8"
      >
        <Sparkles className="text-white star-glow mx-auto" size={32} />
      </motion.div>

      <h1
        ref={titleRef}
        className="text-4xl md:text-7xl font-black text-white mb-8 tracking-tighter max-w-5xl leading-[0.95]"
      >
        {splitText(title)}
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl font-medium leading-relaxed"
      >
        {subtext}
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="flex flex-wrap justify-center gap-4 mb-16"
      >
        {skills.map((skill) => (
          <motion.span
            key={skill.id}
            whileHover={{ scale: 1.1, rotate: 2 }}
            className={`px-8 py-3 rounded-full font-black text-sm tracking-widest uppercase transition-all duration-300 shadow-xl ${skill.color}`}
          >
            {skill.name}
          </motion.span>
        ))}
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8 }}
        onClick={() => navigate('/contact')}
        className="group relative px-12 py-5 bg-gradient-to-r from-[#FFD1DC] to-[#C8A2C8] text-black font-black rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(200,162,200,0.3)]"
      >
        <span className="relative z-10 text-lg">Bana Ulaşın</span>
        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity rounded-2xl" />
      </motion.button>
    </div>
  );
};

export default ProfileDemo;
