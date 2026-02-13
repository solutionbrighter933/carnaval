import { motion, useScroll, useTransform, useSpring, useVelocity, useMotionValueEvent } from "framer-motion";
import { useState, useEffect } from "react";
import { SpriteAnimator } from "./SpriteAnimator";
import runSprite from "@/assets/bunny-run-sprite.png";
import idleSprite from "@/assets/bunny-idle-sprite.png";
import jumpSprite from "@/assets/bunny-jump-sprite.png";
import pawPrint from "@/assets/paw-print.png";

// Random position generator for footprints
const generateFootprints = (count: number) => {
  return Array.from({ length: count }).map((_, i) => ({
    id: i,
    x: Math.random() * 80 + 10, 
    y: i * (100 / count), 
    rotation: Math.random() * 60 - 30,
  }));
};

const footprints = generateFootprints(25);

export function BunnyGuide() {
  const { scrollYProgress } = useScroll();
  const scrollVelocity = useVelocity(scrollYProgress);
  
  const [state, setState] = useState<"idle" | "run" | "jump">("idle");
  const [facingRight, setFacingRight] = useState(true);
  
  // Path Logic: Zig-zag down the screen
  // 0% -> Left
  // 25% -> Right
  // 50% -> Left
  // 75% -> Right
  // 100% -> Center
  const x = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    ["10vw", "80vw", "10vw", "80vw", "50vw"]
  );
  
  const y = useTransform(scrollYProgress, [0, 1], ["10vh", "90vh"]);
  
  // Smooth out the movement
  const smoothX = useSpring(x, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(y, { stiffness: 60, damping: 20 });

  // Monitor velocity and position to determine state and facing
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const velocity = scrollVelocity.get();
    const currentX = smoothX.get();
    const prevX = smoothX.getPrevious();
    
    // Determine Facing Direction based on X movement
    if (Math.abs(currentX - prevX) > 0.5) { // Only change if moving significantly
        if (currentX > prevX) setFacingRight(true); // Moving Right
        else setFacingRight(false); // Moving Left
    }

    // Determine State
    if (Math.abs(velocity) > 0.001) {
      setState("run");
    } else {
      setState("idle");
    }
    
    // Trigger jump at specific sections (e.g., crossing dividers)
    if ((latest > 0.3 && latest < 0.35) || (latest > 0.6 && latest < 0.65)) {
        setState("jump");
    }
  });

  return (
    <>
      {/* Global CSS for Sprite Animation Steps */}
      <style>{`
        @keyframes sprite-play {
          from { background-position: 0 0; }
          to { background-position: 100% 0; }
        }
      `}</style>

      {/* Footprints Layer */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {footprints.map((fp) => (
          <motion.img
            key={fp.id}
            src={pawPrint}
            className="absolute w-6 h-6 md:w-8 md:h-8 opacity-0"
            style={{ 
              left: `${fp.x}%`, 
              top: `${fp.y}%`,
              rotate: fp.rotation 
            }}
            whileInView={{ opacity: 0.15, scale: [0.5, 1] }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          />
        ))}
      </div>

      {/* The Sprite Bunny */}
      <motion.div 
        style={{ 
          top: smoothY, 
          left: smoothX,
          scaleX: facingRight ? 1 : -1, // Flip sprite
          x: "-50%", // Center pivot
          y: "-50%"
        }}
        className="fixed z-50 pointer-events-none w-24 h-24 md:w-32 md:h-32 drop-shadow-2xl filter"
      >
        {/* State Machine for Sprites */}
        {state === "run" && (
            <SpriteAnimator 
                spriteSheet={runSprite} 
                frames={4} 
                fps={12} 
                width={128} 
                height={128} 
                className="w-full h-full"
            />
        )}
        {state === "idle" && (
            <SpriteAnimator 
                spriteSheet={idleSprite} 
                frames={4} 
                fps={4} 
                width={128} 
                height={128} 
                className="w-full h-full"
            />
        )}
        {state === "jump" && (
            <SpriteAnimator 
                spriteSheet={jumpSprite} 
                frames={4} 
                fps={8} 
                width={128} 
                height={128} 
                className="w-full h-full -mt-8" // Offset jump height slightly
            />
        )}

        {/* Speech Bubble Helper */}
        {state === "idle" && (
            <motion.div
                initial={{ opacity: 0, scale: 0, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-primary text-[10px] font-bold py-1 px-3 rounded-xl shadow-lg whitespace-nowrap"
                style={{ scaleX: facingRight ? 1 : -1 }} // Unflip text
            >
                Continue descendo! 👇
            </motion.div>
        )}
      </motion.div>
    </>
  );
}