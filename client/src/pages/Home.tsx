import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { BunnyGuide } from "@/components/BunnyGuide";
import { EggCustomizer } from "@/components/EggCustomizer";
import { VideoBackground } from "@/components/VideoBackground";
import { MeltingDivider } from "@/components/MeltingDivider";
import { motion } from "framer-motion";
import { Star, Truck, ShieldCheck, Heart } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen font-sans selection:bg-accent selection:text-white overflow-x-hidden bg-background">
      <Navbar />
      <BunnyGuide />
      
      <main>
        {/* Hero Section with Video Background */}
        <div className="relative h-[100dvh] w-full">
           <VideoBackground />
           <div className="relative z-10 h-full">
             <Hero />
           </div>
           
           {/* Transition to white content */}
           <div className="absolute bottom-0 left-0 right-0 z-20 translate-y-[98%]">
             <MeltingDivider />
           </div>
        </div>
        
        {/* Content Below - Restored White Branding */}
        <div className="relative z-20 bg-background pt-12">
          
          {/* Features Section */}
          <section className="py-20 px-4">
            <div className="container mx-auto">
              <div className="grid md:grid-cols-3 gap-12 text-center">
                {[
                  { icon: Star, title: "Cacau Premium", desc: "Blend exclusivo de cacau suíço e belga." },
                  { icon: Heart, title: "Feito com Amor", desc: "Produção 100% artesanal por mestres chocolatiers." },
                  { icon: ShieldCheck, title: "Garantia de Entrega", desc: "Embalagem térmica que garante a integridade." }
                ].map((feature, i) => (
                  <motion.div 
                    key={i}
                    className="space-y-4 p-6 rounded-3xl bg-white border border-border hover:shadow-lg transition-all"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.2 }}
                  >
                    <div className="w-16 h-16 mx-auto bg-primary text-white rounded-full flex items-center justify-center shadow-lg">
                      <feature.icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-serif font-bold text-primary">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <EggCustomizer />
          
          {/* Footer Area */}
          <section className="py-24 bg-[#3E2723] text-white text-center relative overflow-hidden mt-12">
            <div className="container mx-auto px-6 relative z-10 space-y-8">
              <h2 className="text-4xl md:text-6xl font-serif">Páscoa Inesquecível</h2>
              <p className="max-w-xl mx-auto text-lg text-white/70">
                Garanta seu Cacao di Pasqua antes que nossa agenda de encomendas 2026 encerre.
              </p>
              
              <div className="flex flex-col md:flex-row items-center justify-center gap-8 mt-12 text-sm text-white/50">
                <span>© 2026 Cacao di Pasqua</span>
                <span className="hidden md:inline">•</span>
                <a href="#" className="hover:text-accent">Termos de Uso</a>
                <a href="#" className="hover:text-accent">Política de Privacidade</a>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}