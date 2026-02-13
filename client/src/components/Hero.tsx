import { motion } from "framer-motion";
import heroEgg from "@/assets/hero-egg-new.png";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[95dvh] flex flex-col justify-center pt-28 pb-12 overflow-hidden mobile-touch-action">
      {/* Content */}
      <div className="container mx-auto px-4 flex flex-col gap-8 relative z-10 h-full justify-center">
        
        {/* Hero Image */}
        <motion.div 
          className="relative w-full max-w-[320px] mx-auto aspect-square flex items-center justify-center mb-4"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {/* Glowing aura */}
          <div className="absolute inset-0 bg-white/10 blur-[60px] rounded-full animate-pulse"></div>
          
          <img 
            src={heroEgg} 
            alt="Premium Chocolate Egg" 
            className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative z-10"
          />
           
           {/* Floating Badge */}
           <motion.div 
             className="absolute -bottom-4 right-0 glass-panel p-3 rounded-2xl z-20"
             animate={{ y: [0, -5, 0] }}
             transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
           >
             <span className="block text-xl font-bold text-accent font-serif leading-none drop-shadow-md">100%</span>
             <span className="text-[10px] uppercase tracking-wide font-bold text-white block mt-1">Artesanal</span>
           </motion.div>
        </motion.div>

        {/* Text Content */}
        <div className="text-center space-y-6 px-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block py-1 px-4 rounded-full bg-white/10 text-white font-bold text-[10px] tracking-wider uppercase mb-4 border border-white/20 backdrop-blur-md">
              Edição Limitada 2026
            </span>
            <h1 className="text-5xl font-serif text-white leading-[0.9] tracking-tight text-glow drop-shadow-2xl">
              Cacao <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-400 italic relative inline-block">
                di Pasqua
              </span>
            </h1>
          </motion.div>
          
          <motion.p 
            className="text-base text-white/80 max-w-xs mx-auto font-medium leading-relaxed drop-shadow-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Crie memórias doces. Ovos personalizados com ingredientes suíços e brinquedos exclusivos.
          </motion.p>
          
          <motion.div 
            className="flex flex-col gap-3 w-full max-w-xs mx-auto pt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button className="h-14 w-full text-lg rounded-full bg-accent hover:bg-accent/90 text-white shadow-[0_0_30px_rgba(220,53,69,0.4)] border border-white/10 backdrop-blur-sm transition-all hover:scale-105">
              Personalizar Agora
            </Button>
            <Button variant="ghost" className="h-10 text-sm text-white/70 hover:text-white hover:bg-white/10">
              Ver Catálogo Completo
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Mobile Scroll Indicator */}
      <motion.div 
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center"
        animate={{ y: [0, 5, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ArrowDown className="w-5 h-5 drop-shadow-lg" />
      </motion.div>
    </section>
  );
}