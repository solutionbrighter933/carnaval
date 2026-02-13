import { Link } from "wouter";
import logoImg from "@/assets/logo.png";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Menu, ShoppingBag } from "lucide-react";

export function Navbar() {
  return (
    <motion.nav 
      className="fixed top-0 left-0 right-0 z-40 border-b border-white/10 shadow-lg bg-black/20 backdrop-blur-xl"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "circOut" }}
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Mobile Menu Icon */}
        <Button variant="ghost" size="icon" className="md:hidden text-white hover:bg-white/10">
          <Menu className="w-6 h-6" />
        </Button>

        {/* Centered Logo on Mobile */}
        <Link href="/">
          <a className="flex items-center gap-2 group absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0">
            <div className="bg-white/90 p-1 rounded-lg backdrop-blur-sm">
               <img src={logoImg} alt="Cacao di Pasqua" className="h-8 w-auto object-contain transition-transform group-hover:scale-105" />
            </div>
            <span className="font-serif text-lg font-bold text-white hidden lg:block tracking-tight text-glow">
              Cacao di Pasqua
            </span>
          </a>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-white/90 ml-auto mr-6">
          <a href="#about" className="hover:text-accent transition-colors drop-shadow-md">Nossa História</a>
          <a href="#customizer" className="hover:text-accent transition-colors drop-shadow-md">Personalizar</a>
        </div>
        
        {/* Mobile Cart Action */}
        <Button size="icon" className="bg-accent/80 hover:bg-accent text-white rounded-full shadow-lg ring-2 ring-white/20 w-10 h-10 backdrop-blur-md">
          <ShoppingBag className="w-5 h-5" />
        </Button>
      </div>
    </motion.nav>
  );
}