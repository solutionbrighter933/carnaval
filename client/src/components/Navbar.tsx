import { Link } from "wouter";
import logoImg from "@/assets/logo.png";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Menu, ShoppingBag } from "lucide-react";

export function Navbar() {
  return (
    <motion.nav 
      className="fixed top-0 left-0 right-0 z-40 bg-background/90 backdrop-blur-md border-b border-primary/5 shadow-sm"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "circOut" }}
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Mobile Menu Icon (Placeholder for now) */}
        <Button variant="ghost" size="icon" className="md:hidden text-primary">
          <Menu className="w-6 h-6" />
        </Button>

        {/* Centered Logo on Mobile */}
        <Link href="/">
          <a className="flex items-center gap-2 group absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0">
            <img src={logoImg} alt="Cacao di Pasqua" className="h-10 w-auto object-contain transition-transform group-hover:scale-105" />
            <span className="font-serif text-lg font-bold text-accent hidden lg:block tracking-tight">
              Cacao di Pasqua
            </span>
          </a>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-primary/80 ml-auto mr-6">
          <a href="#about" className="hover:text-accent transition-colors">Nossa História</a>
          <a href="#customizer" className="hover:text-accent transition-colors">Personalizar</a>
        </div>
        
        {/* Mobile Cart Action */}
        <Button size="icon" className="bg-accent hover:bg-accent/90 text-white rounded-full shadow-md w-10 h-10">
          <ShoppingBag className="w-5 h-5" />
        </Button>
      </div>
    </motion.nav>
  );
}