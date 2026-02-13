import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { BunnyGuide } from "@/components/BunnyGuide";
import { EggCustomizer } from "@/components/EggCustomizer";
import { VideoBackground } from "@/components/VideoBackground";
import { motion } from "framer-motion";
import { Star, Truck, ShieldCheck, Heart } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen font-sans selection:bg-accent selection:text-white overflow-x-hidden">
      <VideoBackground />
      <Navbar />
      <BunnyGuide />
      
      <main className="relative z-10">
        <Hero />
        
        {/* Features Section - Glassmorphism */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="glass-panel rounded-3xl p-8 md:p-12">
              <div className="grid md:grid-cols-3 gap-12 text-center">
                {[
                  { icon: Star, title: "Cacau Premium", desc: "Blend exclusivo de cacau suíço e belga." },
                  { icon: Heart, title: "Feito com Amor", desc: "Produção 100% artesanal por mestres chocolatiers." },
                  { icon: ShieldCheck, title: "Garantia de Entrega", desc: "Embalagem térmica que garante a integridade." }
                ].map((feature, i) => (
                  <motion.div 
                    key={i}
                    className="space-y-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.2 }}
                  >
                    <div className="w-16 h-16 mx-auto bg-gradient-to-br from-accent to-accent/60 rounded-full flex items-center justify-center shadow-lg ring-4 ring-white/10">
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-serif font-bold text-white text-glow">{feature.title}</h3>
                    <p className="text-white/70 leading-relaxed text-sm">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <EggCustomizer />
        
        {/* Call to Action / Footer Area */}
        <section className="py-24 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent z-0"></div>
          <div className="container mx-auto px-6 relative z-10 space-y-8">
            <h2 className="text-4xl md:text-6xl font-serif text-glow">Páscoa Inesquecível</h2>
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
      </main>
    </div>
  );
}