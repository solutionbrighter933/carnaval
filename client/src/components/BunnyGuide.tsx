import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import bunnyDefault from "@/assets/bunny.png";
import bunnyJump from "@/assets/bunny-jump.png";

export function BunnyGuide() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50 flex flex-col items-center gap-1.5 sm:gap-2 group cursor-pointer">
      
      <motion.div 
        initial={{ opacity: 0, y: 10, scale: 0.8 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="bg-white text-primary px-3 sm:px-4 py-1.5 sm:py-2 rounded-2xl rounded-bl-sm shadow-lg border border-primary/10 text-xs sm:text-sm font-bold whitespace-nowrap mb-0.5 relative"
      >
        Converse comigo!
        <div className="absolute -bottom-1.5 left-3 sm:left-4 w-2.5 sm:w-3 h-2.5 sm:h-3 bg-white border-b border-r border-primary/10 rotate-45 transform"></div>
      </motion.div>

      <motion.div
        className="relative w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 drop-shadow-2xl filter"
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
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            />
         </AnimatePresence>
         
         <span className="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 w-3 h-3 sm:w-4 sm:h-4 bg-green-500 border-2 border-white rounded-full shadow-sm"></span>
      </motion.div>
    </div>
  );
}
