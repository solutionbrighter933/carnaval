import { motion } from "framer-motion";
import heroEgg from "@/assets/hero-egg-new.png";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[95dvh] flex flex-col justify-center pt-24 sm:pt-28 pb-8 sm:pb-12 overflow-hidden mobile-touch-action">
      <div className="container mx-auto px-4 flex flex-col gap-4 sm:gap-8 relative z-10 h-full justify-center">
        
        <motion.div 
          className="relative w-full max-w-[240px] sm:max-w-[320px] mx-auto aspect-square flex items-center justify-center mb-2 sm:mb-4"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="absolute inset-0 bg-white/10 blur-[60px] rounded-full animate-pulse"></div>
          
          <img 
            src={heroEgg} 
            alt="Premium Chocolate Egg" 
            className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative z-10"
          />
           
           <motion.div 
             className="absolute -bottom-2 sm:-bottom-4 right-0 glass-panel p-2 sm:p-3 rounded-xl sm:rounded-2xl z-20"
             animate={{ y: [0, -5, 0] }}
             transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
           >
             <span className="block text-lg sm:text-xl font-bold text-accent font-serif leading-none drop-shadow-md">100%</span>
             <span className="text-[8px] sm:text-[10px] uppercase tracking-wide font-bold text-white block mt-0.5 sm:mt-1">Artesanal</span>
           </motion.div>
        </motion.div>

        <div className="text-center space-y-4 sm:space-y-6 px-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block py-1 px-3 sm:px-4 rounded-full bg-white/10 text-white font-bold text-[9px] sm:text-[10px] tracking-wider uppercase mb-3 sm:mb-4 border border-white/20 backdrop-blur-md">
              Edição Limitada 2026
            </span>
            <h1 className="text-4xl sm:text-5xl font-serif text-white leading-[0.95] tracking-tight text-glow drop-shadow-2xl">
              Cacao <br />
              <motion.span
                className="text-transparent bg-clip-text bg-[length:200%_200%] italic relative inline-block pb-1"
                style={{ backgroundImage: "linear-gradient(90deg, hsl(350 70% 45%), #f97316, hsl(350 70% 45%), #f97316)" }}
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                di Pasqua
              </motion.span>
            </h1>
          </motion.div>
          
          <motion.p 
            className="text-sm sm:text-base text-white/80 max-w-xs mx-auto font-medium leading-relaxed drop-shadow-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: [0, 1, 0.4, 1], y: 0 }}
            transition={{ opacity: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }, y: { duration: 0.8, delay: 0.4 } }}
          >
            Crie memórias doces. Ovos personalizados com ingredientes suíços e brinquedos exclusivos.
          </motion.p>
          
          <motion.div 
            className="flex flex-col gap-2.5 sm:gap-3 w-full max-w-xs mx-auto pt-2 sm:pt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button
              data-testid="button-personalizar"
              className="h-12 sm:h-14 w-full text-base sm:text-lg rounded-full bg-accent hover:bg-accent/90 text-white shadow-[0_0_30px_rgba(220,53,69,0.4)] border border-white/10 backdrop-blur-sm transition-all hover:scale-105 active:scale-95"
              onClick={() => document.getElementById("customizer")?.scrollIntoView({ behavior: "smooth" })}
            >
              Personalizar Agora
            </Button>
          </motion.div>
        </div>
      </div>

      <motion.div 
        className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center"
        animate={{ y: [0, 5, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5 drop-shadow-lg" />
      </motion.div>
    </section>
  );
}
