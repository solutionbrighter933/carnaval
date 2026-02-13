import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Upload, Sparkles, Check, ChevronRight, ChevronLeft, ShoppingBag } from "lucide-react";

const INGREDIENTS = [
  { id: "lindt", label: "Lindt", price: "+15" },
  { id: "milka", label: "Milka", price: "+10" },
  { id: "dubai", label: "Dubai", price: "+25" },
  { id: "alpino", label: "Alpino", price: "+12" },
  { id: "nutella", label: "Nutella", price: "+15" },
  { id: "lacreme", label: "La Creme", price: "+18" },
];

const FILLINGS = [
  { id: "nutella", label: "Nutella", color: "bg-[#5D4037]" },
  { id: "ovomaltine", label: "Ovomaltine", color: "bg-[#FF9800]" },
  { id: "pistache", label: "Pistache", color: "bg-[#9CCC65]" },
  { id: "doce-leite", label: "Doce Leite", color: "bg-[#D7CCC8]" },
  { id: "ninho", label: "Leite Ninho", color: "bg-[#FFF9C4]" },
];

const STEPS = [
  { id: "size", title: "Tamanho" },
  { id: "filling", title: "Recheio" },
  { id: "extras", title: "Extras" },
  { id: "toy", title: "Foto & Toy" },
];

export function EggCustomizer() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [weight, setWeight] = useState([350]);
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [selectedFilling, setSelectedFilling] = useState("nutella");

  const toggleIngredient = (id: string) => {
    setSelectedIngredients(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const nextStep = () => {
    if (currentStepIndex < STEPS.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
      document.getElementById("customizer-card")?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const prevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  return (
    <section id="customizer" className="py-16 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <motion.span className="text-accent font-bold tracking-widest uppercase text-xs drop-shadow-md">Atelier Virtual</motion.span>
          <motion.h2 className="text-3xl font-serif text-white mt-2 text-glow">Seu Ovo, Sua Arte</motion.h2>
        </div>

        {/* Mobile Stepper - Glass */}
        <div className="flex justify-between mb-8 relative px-2">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/20 -z-10 -translate-y-1/2 rounded-full"></div>
          {STEPS.map((step, idx) => (
            <div 
              key={step.id} 
              className={`flex flex-col items-center gap-1 transition-all ${idx <= currentStepIndex ? 'opacity-100' : 'opacity-50'}`}
              onClick={() => setCurrentStepIndex(idx)}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all backdrop-blur-md shadow-lg border ${idx === currentStepIndex ? 'bg-accent text-white scale-110 border-accent' : idx < currentStepIndex ? 'bg-white/20 text-white border-white/20' : 'bg-black/20 text-white/50 border-white/10'}`}>
                {idx + 1}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-white bg-black/40 px-2 py-0.5 rounded-full backdrop-blur-sm border border-white/5">{step.title}</span>
            </div>
          ))}
        </div>

        <div className="grid gap-6">
          {/* Mobile Preview Card - Glass */}
          <motion.div 
            className="aspect-[4/3] rounded-3xl glass-panel relative overflow-hidden mx-auto w-full max-w-sm border border-white/20"
            layoutId="preview-card"
          >
            {/* Glossy Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none z-10"></div>
            
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-40 h-52 bg-white/5 rounded-[60px] border-4 border-white/30 shadow-2xl flex items-center justify-center relative overflow-hidden backdrop-blur-sm transition-all duration-500">
                {/* Dynamic Filling Color */}
                <div className={`absolute inset-0 opacity-40 transition-colors duration-500 ${FILLINGS.find(f => f.id === selectedFilling)?.color}`}></div>
                
                <span className="text-white/80 font-serif italic text-sm text-center px-4 drop-shadow-md z-20">
                  {weight[0]}g<br/>
                  <span className="text-xs not-italic font-sans opacity-70">
                    {FILLINGS.find(f => f.id === selectedFilling)?.label}
                  </span>
                </span>
                
                {/* Floating Ingredients Animation */}
                <AnimatePresence>
                  {selectedIngredients.map((ing) => (
                    <motion.div
                      key={ing}
                      className="absolute bg-white/95 px-2 py-0.5 rounded-full text-[10px] font-bold text-primary shadow-lg border border-primary/10 whitespace-nowrap z-20"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ 
                        scale: 1, 
                        opacity: 1,
                        x: Math.random() * 60 - 30, 
                        y: Math.random() * 80 - 40 
                      }}
                      exit={{ scale: 0, opacity: 0 }}
                    >
                      {INGREDIENTS.find(item => item.id === ing)?.label}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* Controls Area - Glass Card */}
          <div id="customizer-card" className="glass-panel rounded-2xl p-6 min-h-[300px] flex flex-col justify-between backdrop-blur-xl bg-black/40">
            <AnimatePresence mode="wait">
              {currentStepIndex === 0 && (
                <motion.div 
                  key="step-size"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="text-center space-y-2">
                    <Label className="text-lg font-serif text-white">Escolha o Peso</Label>
                    <div className="text-4xl font-bold text-accent drop-shadow-lg">{weight[0]}g</div>
                  </div>
                  
                  <div className="px-4 py-8">
                    <Slider 
                      defaultValue={[350]} 
                      max={500} 
                      min={200} 
                      step={50} 
                      onValueChange={setWeight}
                      className="cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-white/60 font-medium mt-4 uppercase">
                      <span>Pequeno</span>
                      <span>Médio</span>
                      <span>Grande</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStepIndex === 1 && (
                <motion.div 
                  key="step-filling"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <Label className="text-lg font-serif text-white block text-center mb-4">Recheio Cremoso</Label>
                  <div className="grid grid-cols-1 gap-3 max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
                    {FILLINGS.map((filling) => (
                      <div 
                        key={filling.id}
                        onClick={() => setSelectedFilling(filling.id)}
                        className={`flex items-center gap-4 p-3 rounded-xl border transition-all cursor-pointer backdrop-blur-sm ${selectedFilling === filling.id ? 'border-accent bg-accent/20' : 'border-white/10 bg-white/5 hover:bg-white/10'}`}
                      >
                        <div className={`w-8 h-8 rounded-full shadow-lg border border-white/20 ${filling.color}`}></div>
                        <span className="font-medium text-sm flex-1 text-white">{filling.label}</span>
                        {selectedFilling === filling.id && <Check className="w-5 h-5 text-accent" />}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {currentStepIndex === 2 && (
                <motion.div 
                  key="step-extras"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <Label className="text-lg font-serif text-white block text-center mb-4">Adicionais Premium</Label>
                  <div className="grid grid-cols-2 gap-3 max-h-[250px] overflow-y-auto custom-scrollbar">
                    {INGREDIENTS.map((ing) => (
                      <div 
                        key={ing.id}
                        className={`p-3 rounded-xl border transition-all cursor-pointer flex flex-col items-center text-center gap-2 backdrop-blur-sm ${selectedIngredients.includes(ing.id) ? 'border-accent bg-accent/20 shadow-lg shadow-accent/10' : 'border-white/10 bg-white/5 hover:bg-white/10'}`}
                        onClick={() => toggleIngredient(ing.id)}
                      >
                        <span className="text-sm font-bold text-white">{ing.label}</span>
                        <span className="text-xs bg-white/10 px-2 py-0.5 rounded-full text-white/70">R$ {ing.price}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {currentStepIndex === 3 && (
                <motion.div 
                  key="step-toy"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="text-center">
                    <Label className="text-lg font-serif text-white">Brinquedo Personalizado</Label>
                    <p className="text-xs text-white/60 mt-1">Transforme uma foto em um boneco 3D</p>
                  </div>
                  
                  <div className="border-2 border-dashed border-white/20 rounded-2xl bg-white/5 p-6 text-center cursor-pointer hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-3 border border-white/10">
                      <Upload className="w-6 h-6 text-accent" />
                    </div>
                    <span className="text-sm font-medium text-white/80">Toque para enviar foto</span>
                  </div>

                  <div className="bg-gradient-to-r from-accent/20 to-transparent p-4 rounded-xl border border-accent/20 flex gap-3 items-center backdrop-blur-sm">
                    <Sparkles className="w-5 h-5 text-accent flex-shrink-0" />
                    <p className="text-xs text-white/90 leading-tight">
                      Inclui modelagem 3D exclusiva "Tal Pai, Tal Filho" baseada na sua foto.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            <div className="flex gap-3 mt-8 pt-4 border-t border-white/10">
              <Button 
                variant="ghost" 
                className="flex-1 rounded-xl border border-white/10 hover:bg-white/10 text-white" 
                onClick={prevStep}
                disabled={currentStepIndex === 0}
              >
                <ChevronLeft className="w-4 h-4 mr-2" /> Voltar
              </Button>
              
              {currentStepIndex === STEPS.length - 1 ? (
                <Button className="flex-[2] rounded-xl bg-accent hover:bg-accent/90 text-white shadow-[0_0_20px_rgba(220,53,69,0.3)]">
                  <ShoppingBag className="w-4 h-4 mr-2" /> Encomendar
                </Button>
              ) : (
                <Button className="flex-[2] rounded-xl bg-white text-primary hover:bg-white/90 shadow-lg" onClick={nextStep}>
                  Próximo <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}