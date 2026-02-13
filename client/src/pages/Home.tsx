import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { BunnyGuide } from "@/components/BunnyGuide";
import { EggCustomizer } from "@/components/EggCustomizer";
import { VideoBackground } from "@/components/VideoBackground";
import { MeltingDivider } from "@/components/MeltingDivider";
import { motion } from "framer-motion";
import { Star, Truck, ShieldCheck, Heart, Gem, MapPin, Award } from "lucide-react";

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
          
          <section className="py-12 sm:py-20 px-4" id="about">
            <div className="container mx-auto max-w-lg sm:max-w-5xl">
              <div className="text-center mb-8 sm:mb-12">
                <motion.span
                  className="text-accent font-bold tracking-widest uppercase text-[10px] sm:text-xs"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                >
                  Por que nos escolher
                </motion.span>
                <motion.h2
                  className="text-2xl sm:text-4xl font-serif text-primary mt-2"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  Tradição & Excelência
                </motion.h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {[
                  { icon: Gem, title: "Cacau Suíço", desc: "Blend exclusivo importado da Suíça e Bélgica, selecionado grão a grão para garantir sabor e textura incomparáveis." },
                  { icon: MapPin, title: "Feito em Gramado", desc: "Processo artesanal desenvolvido na capital do chocolate brasileiro, por mestres chocolateiros com décadas de experiência." },
                  { icon: Heart, title: "100% Artesanal", desc: "Cada ovo é moldado, recheado e decorado à mão com dedicação. Nenhuma linha de produção industrial." },
                  { icon: Award, title: "Ingredientes Nobres", desc: "Lindt, Milka, Dubai Chocolate — trabalhamos apenas com as marcas mais prestigiadas do mundo." },
                  { icon: ShieldCheck, title: "Entrega Garantida", desc: "Embalagem térmica premium com proteção anti-impacto que garante a integridade do seu ovo até a sua porta." },
                  { icon: Star, title: "Brinquedo Exclusivo", desc: "Tecnologia de impressão 3D transforma a foto do seu filho em um boneco personalizado dentro do ovo." },
                ].map((feature, i) => (
                  <motion.div 
                    key={i}
                    className="group relative p-5 sm:p-6 rounded-2xl bg-white border border-border text-left overflow-hidden cursor-default"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -4, boxShadow: "0 20px 40px -12px rgba(62,39,35,0.15)" }}
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-accent/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="relative z-10">
                      <div className="w-11 h-11 sm:w-12 sm:h-12 bg-gradient-to-br from-primary to-primary/80 text-white rounded-xl flex items-center justify-center shadow-lg mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                        <feature.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>
                      <h3 className="text-sm sm:text-base font-serif font-bold text-primary mb-1.5">{feature.title}</h3>
                      <p className="text-muted-foreground leading-relaxed text-xs sm:text-sm">{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <EggCustomizer />
          
          <section className="py-14 sm:py-24 bg-[#3E2723] text-white text-center relative overflow-hidden mt-8 sm:mt-12">
            <div className="container mx-auto px-4 sm:px-6 relative z-10 space-y-5 sm:space-y-8">
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif">Páscoa Inesquecível</h2>
              <p className="max-w-xl mx-auto text-sm sm:text-lg text-white/70 leading-relaxed">
                Garanta seu Cacao di Pasqua antes que nossa agenda de encomendas 2026 encerre.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-8 mt-8 sm:mt-12 text-xs sm:text-sm text-white/50">
                <span>© 2026 Cacao di Pasqua</span>
                <span className="hidden sm:inline">•</span>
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