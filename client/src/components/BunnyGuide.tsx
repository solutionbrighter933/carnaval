import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import bunnyDefault from "@/assets/bunny.png";
import bunnyJump from "@/assets/bunny-jump.png";

export function BunnyGuide() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col items-center gap-2 group cursor-pointer">
      
      {/* Speech Bubble "Converse comigo" */}
      <motion.div 
        initial={{ opacity: 0, y: 10, scale: 0.8 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="bg-white text-primary px-4 py-2 rounded-2xl rounded-bl-sm shadow-lg border border-primary/10 text-sm font-bold whitespace-nowrap mb-1 relative"
      >
        Converse comigo!
        {/* Triangle pointer */}
        <div className="absolute -bottom-1.5 left-4 w-3 h-3 bg-white border-b border-r border-primary/10 rotate-45 transform"></div>
      </motion.div>

      {/* Bunny Container */}
      <motion.div
        className="relative w-24 h-24 md:w-28 md:h-28 drop-shadow-2xl filter"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
         <AnimatePresence mode="wait">
            <motion.img 
              key={isHovered ? "jump" : "default"}
              src={isHovered ? bunnyJump : bunnyDefault} 
              alt="Bunny Chat" 
              className="w-full h-full object-contain"
              animate={{ 
                y: [0, -15, 0], // Slow continuous jump
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 3, // Slow duration
                ease: "easeInOut"
              }}
            />
         </AnimatePresence>
         
         {/* Online Indicator */}
         <span className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 border-2 border-white rounded-full shadow-sm"></span>
      </motion.div>
    </div>
  );
}