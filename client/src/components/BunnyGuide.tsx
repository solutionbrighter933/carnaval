import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import bunnyImg from "@/assets/bunny.png";

export function BunnyGuide() {
  const { scrollYProgress } = useScroll();
  
  // Map scroll progress to vertical position (0% to 80% of viewport height)
  const y = useTransform(scrollYProgress, [0, 1], ["10vh", "80vh"]);
  
  // Add some spring physics for natural movement
  const smoothY = useSpring(y, { stiffness: 100, damping: 20 });
  
  // Rotate slightly based on movement to simulate "walking/hopping"
  const rotate = useTransform(scrollYProgress, [0, 0.2, 0.4, 0.6, 0.8, 1], [0, -5, 5, -5, 5, 0]);

  return (
    <motion.div 
      style={{ top: smoothY, rotate }}
      className="fixed right-4 z-50 pointer-events-none w-24 md:w-32 lg:w-40 hidden md:block"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
    >
      <motion.img 
        src={bunnyImg} 
        alt="Bunny Guide" 
        className="w-full drop-shadow-2xl"
        animate={{ 
          y: [0, -10, 0],
        }}
        transition={{ 
          repeat: Infinity, 
          duration: 2,
          ease: "easeInOut"
        }}
      />
      
      {/* Little footprint particles could go here if we had time, 
          but for now the bobbing bunny follows the scroll nicely */}
    </motion.div>
  );
}