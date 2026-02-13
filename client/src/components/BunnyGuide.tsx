import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import bunnyDefault from "@/assets/bunny.png";
import bunnyPeek from "@/assets/bunny-peek.png";
import bunnyJump from "@/assets/bunny-jump.png";
import bunnyHolding from "@/assets/bunny-holding.png";
import pawPrint from "@/assets/paw-print.png";

// Random position generator for footprints
const generateFootprints = (count: number) => {
  return Array.from({ length: count }).map((_, i) => ({
    id: i,
    x: Math.random() * 80 + 10, // 10% to 90% width
    y: i * (100 / count), // Distributed vertically
    rotation: Math.random() * 60 - 30,
    delay: i * 0.5
  }));
};

const footprints = generateFootprints(20);

export function BunnyGuide() {
  const { scrollYProgress, scrollY } = useScroll();
  const [currentMood, setCurrentMood] = useState<"default" | "peek" | "jump" | "holding">("default");
  const [facingRight, setFacingRight] = useState(false);
  
  // Use scroll velocity to determine direction? 
  // For now, let's just make him wander a bit based on scroll sections
  
  // Map vertical position
  const y = useTransform(scrollYProgress, [0, 1], ["15vh", "85vh"]);
  const smoothY = useSpring(y, { stiffness: 80, damping: 20 });
  
  // Map horizontal movement - weaving back and forth
  const xPercent = useTransform(
    scrollYProgress, 
    [0, 0.2, 0.4, 0.6, 0.8, 1], 
    [0, 150, -20, 100, -50, 0] // Zig zag across screen (mobile width)
  );
  const smoothX = useSpring(xPercent, { stiffness: 50, damping: 15 });

  // Detect scroll interactions to change mood
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      // Determine direction for facing
      const currentX = xPercent.get();
      const prevX = xPercent.getPrevious();
      if (currentX > prevX) setFacingRight(true);
      else setFacingRight(false);
      
      // Change mood based on position
      if (latest < 0.1) setCurrentMood("default");
      else if (latest > 0.15 && latest < 0.3) setCurrentMood("peek"); // Hiding behind content
      else if (latest > 0.45 && latest < 0.6) setCurrentMood("jump"); // Jumping over divider
      else if (latest > 0.8) setCurrentMood("holding"); // Presenting offer
      else setCurrentMood("default");
    });
    return () => unsubscribe();
  }, [scrollYProgress, xPercent]);

  const getImage = () => {
    switch (currentMood) {
      case "peek": return bunnyPeek;
      case "jump": return bunnyJump;
      case "holding": return bunnyHolding;
      default: return bunnyDefault;
    }
  };

  return (
    <>
      {/* Footprints Layer - Behind everything */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-10 overflow-hidden">
        {footprints.map((fp) => (
          <motion.img
            key={fp.id}
            src={pawPrint}
            className="absolute w-6 h-6 md:w-8 md:h-8"
            style={{ 
              left: `${fp.x}%`, 
              top: `${fp.y}%`,
              rotate: fp.rotation 
            }}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 0.6, scale: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.5 }}
          />
        ))}
      </div>

      {/* The Bunny Character */}
      <motion.div 
        style={{ 
          top: smoothY, 
          x: smoothX,
          scaleX: facingRight ? -1 : 1, // Flip based on direction
        }}
        className="fixed left-4 md:left-10 z-50 pointer-events-none w-28 md:w-32 drop-shadow-2xl"
      >
        <AnimatePresence mode="wait">
          <motion.img 
            key={currentMood}
            src={getImage()} 
            alt="Bunny"
            className="w-full h-auto object-contain"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              y: currentMood === "jump" ? [0, -40, 0] : [0, -5, 0], // Bounce animation
            }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ 
              opacity: { duration: 0.2 },
              y: { repeat: Infinity, duration: currentMood === "jump" ? 0.8 : 2, ease: "easeInOut" }
            }}
          />
        </AnimatePresence>
        
        {/* Speech Bubble / Expression */}
        <AnimatePresence>
          {currentMood === "peek" && (
            <motion.div 
              initial={{ opacity: 0, scale: 0, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0 }}
              className="absolute -top-12 -right-8 bg-white p-2 rounded-xl rounded-bl-none shadow-lg border border-primary/10 text-xs font-serif text-primary w-24 text-center whitespace-normal"
              style={{ scaleX: facingRight ? -1 : 1 }} // Keep text readable if bunny flipped
            >
              <span className="block" style={{ scaleX: facingRight ? -1 : 1 }}>Psiu! Veja isso...</span>
            </motion.div>
          )}
          {currentMood === "holding" && (
            <motion.div 
              initial={{ opacity: 0, scale: 0, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0 }}
              className="absolute -top-12 -right-8 bg-accent text-white p-2 rounded-xl rounded-bl-none shadow-lg w-28 text-center"
              style={{ scaleX: facingRight ? -1 : 1 }}
            >
              <span className="block font-bold text-xs" style={{ scaleX: facingRight ? -1 : 1 }}>Pronto pra você!</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}