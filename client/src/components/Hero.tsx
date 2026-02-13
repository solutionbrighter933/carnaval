import { motion } from "framer-motion";
import heroEgg from "@/assets/hero-egg.png";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-[#FAF3E0]">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#3E2723]/5 -skew-x-12 translate-x-32 z-0"></div>
      
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Text Content */}
        <div className="space-y-8 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-accent/10 text-accent font-bold text-sm tracking-wider uppercase mb-4 border border-accent/20">
              Edição Limitada 2026
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-primary leading-[0.9]">
              Cacao <br />
              <span className="text-accent italic">di Pasqua</span>
            </h1>
          </motion.div>
          
          <motion.p 
            className="text-lg md:text-xl text-muted-foreground max-w-lg mx-auto lg:mx-0 font-medium"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Não é apenas chocolate. É uma memória esculpida. Crie ovos 100% personalizados com ingredientes suíços e brinquedos exclusivos feitos a partir de suas fotos.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Button className="h-14 px-8 text-lg rounded-full bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20">
              Personalizar Agora
            </Button>
            <Button variant="outline" className="h-14 px-8 text-lg rounded-full border-primary/20 text-primary hover:bg-primary/5">
              Conhecer a Coleção
            </Button>
          </motion.div>
        </div>

        {/* Hero Image */}
        <motion.div 
          className="relative"
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        >
          <div className="relative z-10">
             <img 
               src={heroEgg} 
               alt="Premium Chocolate Egg" 
               className="w-full max-w-lg mx-auto drop-shadow-2xl"
             />
             
             {/* Floating Badge */}
             <motion.div 
               className="absolute top-10 right-0 md:right-10 bg-white/90 backdrop-blur p-4 rounded-2xl shadow-xl border border-white max-w-[150px] text-center rotate-6"
               animate={{ y: [0, -10, 0] }}
               transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
             >
               <span className="block text-2xl font-bold text-accent font-serif">100%</span>
               <span className="text-xs uppercase tracking-wide font-bold text-primary">Artesanal & Personalizado</span>
             </motion.div>
          </div>
          
          {/* Decorative Blur behind egg */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-accent/20 blur-[100px] rounded-full -z-10"></div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-primary/40 flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <span className="text-xs uppercase tracking-widest">Role para descobrir</span>
        <ArrowDown className="w-4 h-4" />
      </motion.div>
    </section>
  );
}