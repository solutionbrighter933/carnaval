import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { BunnyGuide } from "@/components/BunnyGuide";
import { EggCustomizer } from "@/components/EggCustomizer";
import { VideoBackground } from "@/components/VideoBackground";
import { MeltingDivider } from "@/components/MeltingDivider";
import { motion } from "framer-motion";
import { Star, Truck, ShieldCheck, Heart, Gem, MapPin, Award, Clock, HandMetal } from "lucide-react";
import chocolateiroImg from "@assets/b106d31d-343e-4547-b4bc-9ae22b8bbfe0_1771024050017.png";
import fabricaImg from "@assets/local_1771024042492.png";
import logoImg from "@assets/LOGO_1771024123875.png";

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
                      <motion.div
                        className="w-11 h-11 sm:w-12 sm:h-12 bg-gradient-to-br from-primary to-primary/80 text-white rounded-xl flex items-center justify-center shadow-lg mb-4"
                        initial={{ scale: 0.8, rotate: -10 }}
                        whileInView={{
                          scale: [1, 1.15, 1, 1.1, 1],
                          rotate: [0, 5, -3, 4, 0],
                        }}
                        transition={{
                          delay: i * 0.15,
                          duration: 2.5,
                          repeat: Infinity,
                          repeatDelay: 3,
                          ease: "easeInOut",
                        }}
                        viewport={{ once: false }}
                      >
                        <feature.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                      </motion.div>
                      <h3 className="text-sm sm:text-base font-serif font-bold text-primary mb-1.5">{feature.title}</h3>
                      <p className="text-muted-foreground leading-relaxed text-xs sm:text-sm">{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-10 sm:py-16 px-4">
            <div className="container mx-auto max-w-lg sm:max-w-5xl space-y-12 sm:space-y-20">

              <motion.div
                className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="w-full sm:w-1/2 rounded-2xl overflow-hidden shadow-xl">
                  <img src={chocolateiroImg} alt="Mestres Chocolateiros Cacao di Pasqua" className="w-full h-56 sm:h-72 object-cover" />
                </div>
                <div className="w-full sm:w-1/2 space-y-3 sm:space-y-4">
                  <span className="text-accent font-bold tracking-widest uppercase text-[10px] sm:text-xs">Nossos Mestres</span>
                  <h3 className="text-xl sm:text-3xl font-serif text-primary leading-tight">Feito à Mão por Mestres Chocolateiros</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                    Cada ovo de Páscoa Cacao di Pasqua é cuidadosamente produzido à mão por nossos mestres chocolateiros. Da temperagem do chocolate ao recheio cremoso, cada etapa segue um rigoroso processo artesanal que garante a qualidade e o sabor únicos que nos tornaram referência em Gramado.
                  </p>
                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                    Nossa equipe utiliza técnicas tradicionais europeias combinadas com ingredientes selecionados, criando ovos que são verdadeiras obras de arte comestíveis. Todo o processo é feito com luvas, toucas e seguindo os mais altos padrões de higiene e qualidade.
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="flex flex-col sm:flex-row-reverse items-center gap-6 sm:gap-10"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="w-full sm:w-1/2 rounded-2xl overflow-hidden shadow-xl">
                  <img src={fabricaImg} alt="Fábrica Cacao di Pasqua em Gramado" className="w-full h-56 sm:h-72 object-cover" />
                </div>
                <div className="w-full sm:w-1/2 space-y-3 sm:space-y-4">
                  <span className="text-accent font-bold tracking-widest uppercase text-[10px] sm:text-xs">Nossa Fábrica</span>
                  <h3 className="text-xl sm:text-3xl font-serif text-primary leading-tight">Loja & Fábrica Cacao di Pasqua</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                    Localizada no coração de Gramado, a capital brasileira do chocolate, nossa fábrica é onde a magia acontece. Com uma estrutura que remete a um castelo europeu, o espaço une tradição e modernidade em cada detalhe.
                  </p>
                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                    Venha conhecer nosso processo de produção e experimentar nossos chocolates frescos, direto da fábrica para você.
                  </p>
                  <div className="flex items-start gap-2 bg-secondary/30 rounded-xl p-3 mt-2">
                    <MapPin className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-primary/80 font-medium">
                      Rua João Carniel, 689 - Carniel, Gramado - RS
                    </p>
                  </div>
                </div>
              </motion.div>

            </div>
          </section>

          <EggCustomizer />
          
          <section className="py-14 sm:py-24 text-white text-center relative overflow-hidden mt-8 sm:mt-12 footer-gradient">
            <div className="container mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center space-y-6 sm:space-y-8">
              <img src={logoImg} alt="Cacao di Pasqua" className="w-40 sm:w-56 mx-auto drop-shadow-2xl" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-xl w-full text-left text-xs sm:text-sm">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-white/80 flex-shrink-0 mt-0.5" />
                  <span className="text-white/80">Rua João Carniel, 689 - Carniel, Gramado - RS</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-white/80 font-bold w-4 flex-shrink-0 text-center">@</span>
                  <span className="text-white/80">contato@cacaudipasqua.com.br</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-white/80 font-bold w-4 flex-shrink-0 text-center">☎</span>
                  <span className="text-white/80">(54) 3295-1923</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-white/80 font-bold w-4 flex-shrink-0 text-center">⬡</span>
                  <span className="text-white/80">CNPJ: 42.891.307/0001-56</span>
                </div>
              </div>

              <div className="w-full max-w-md border-t border-white/20 pt-5 mt-4">
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-8 text-xs sm:text-sm text-white/50">
                  <span>© 2026 Cacao di Pasqua</span>
                  <span className="hidden sm:inline">•</span>
                  <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
                  <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}