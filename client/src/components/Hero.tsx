import { motion } from "framer-motion";
import heroEgg from "@/assets/hero-egg.png";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[95dvh] flex flex-col justify-center pt-20 pb-12 overflow-hidden bg-[#FAF3E0] mobile-touch-action">
      {/* Mobile-first Background */}
      <div className="absolute top-0 right-0 w-full h-[60%] bg-[#3E2723]/5 rounded-bl-[100px] z-0"></div>
      
      <div className="container mx-auto px-4 flex flex-col gap-6 relative z-10 h-full justify-center">
        
        {/* Mobile-First Layout: Image Top/Middle for impact, Text surrounding */}
        <motion.div 
          className="relative w-full max-w-[320px] mx-auto aspect-square flex items-center justify-center mb-4"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {/* Glowing aura */}
          <div className="absolute inset-0 bg-accent/10 blur-[60px] rounded-full animate-pulse"></div>
          
          <img 
            src={heroEgg} 
            alt="Premium Chocolate Egg" 
            className="w-full h-full object-contain drop-shadow-2xl relative z-10"
          />
           
           {/* Floating Badge - Mobile Optimized Position */}
           <motion.div 
             className="absolute -bottom-4 right-0 bg-white/95 backdrop-blur-md p-3 rounded-2xl shadow-xl border border-white z-20"
             animate={{ y: [0, -5, 0] }}
             transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
           >
             <span className="block text-xl font-bold text-accent font-serif leading-none">100%</span>
             <span className="text-[10px] uppercase tracking-wide font-bold text-primary block mt-1">Artesanal</span>
           </motion.div>
        </motion.div>

        {/* Text Content - Center aligned for mobile */}
        <div className="text-center space-y-4 px-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-accent/10 text-accent font-bold text-[10px] tracking-wider uppercase mb-3 border border-accent/20">
              Edição 2026
            </span>
            <h1 className="text-5xl font-serif text-primary leading-[0.9] tracking-tight">
              Cacao <br />
              <span className="text-accent italic relative inline-block">
                di Pasqua
                <svg className="absolute w-full h-2 -bottom-1 left-0 text-accent opacity-40" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="none" />
                </svg>
              </span>
            </h1>
          </motion.div>
          
          <motion.p 
            className="text-base text-muted-foreground max-w-xs mx-auto font-medium leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Crie memórias doces. Ovos personalizados com ingredientes suíços e brinquedos exclusivos.
          </motion.p>
          
          <motion.div 
            className="flex flex-col gap-3 w-full max-w-xs mx-auto pt-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button className="h-14 w-full text-lg rounded-full bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20 animate-in fade-in zoom-in duration-500">
              Personalizar Agora
            </Button>
            <Button variant="ghost" className="h-10 text-sm text-primary/60 hover:text-primary hover:bg-transparent">
              Ver Catálogo Completo
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Mobile Scroll Indicator */}
      <motion.div 
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-primary/30 flex flex-col items-center"
        animate={{ y: [0, 5, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ArrowDown className="w-5 h-5" />
      </motion.div>
    </section>
  );
}