import { Link } from "wouter";
import logoImg from "@/assets/logo-new.png";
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
      <div className="container mx-auto px-3 sm:px-4 h-16 sm:h-20 flex items-center justify-between">
        <Button variant="ghost" size="icon" className="md:hidden text-white hover:bg-white/10 w-9 h-9 sm:w-10 sm:h-10">
          <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
        </Button>

        <Link href="/" className="flex items-center gap-2 group absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 md:static md:translate-x-0 md:translate-y-0">
          <div className="transition-transform group-hover:scale-105">
             <img src={logoImg} alt="Cacao di Pasqua" className="h-10 sm:h-12 md:h-14 w-auto object-contain drop-shadow-lg" />
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-white/90 ml-auto mr-6">
          <a href="#about" className="hover:text-accent transition-colors drop-shadow-md">Nossa História</a>
          <a href="#customizer" className="hover:text-accent transition-colors drop-shadow-md">Personalizar</a>
        </div>
        
        <Button
          size="icon"
          data-testid="button-cart"
          className="bg-accent/80 hover:bg-accent text-white rounded-full shadow-lg ring-2 ring-white/20 w-9 h-9 sm:w-10 sm:h-10 backdrop-blur-md"
          onClick={() => document.getElementById("customizer")?.scrollIntoView({ behavior: "smooth" })}
        >
          <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
        </Button>
      </div>
    </motion.nav>
  );
}
