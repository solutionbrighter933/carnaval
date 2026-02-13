import { Link } from "wouter";
import logoImg from "@/assets/logo.png";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function Navbar() {
  return (
    <motion.nav 
      className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-md border-b border-primary/10"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "circOut" }}
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-3 group">
            <img src={logoImg} alt="Cacao di Pasqua" className="h-12 w-auto object-contain transition-transform group-hover:scale-105" />
            <span className="font-serif text-2xl font-bold text-accent hidden md:block tracking-tight">
              Cacao di Pasqua
            </span>
          </a>
        </Link>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-primary/80">
            <a href="#about" className="hover:text-accent transition-colors">Nossa História</a>
            <a href="#customizer" className="hover:text-accent transition-colors">Personalizar</a>
            <a href="#faq" className="hover:text-accent transition-colors">Dúvidas</a>
          </div>
          
          <Button className="bg-accent hover:bg-accent/90 text-white font-medium rounded-full px-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5">
            Encomendar Agora
          </Button>
        </div>
      </div>
    </motion.nav>
  );
}