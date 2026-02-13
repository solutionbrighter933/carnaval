import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, Camera, Sparkles, Check } from "lucide-react";

const INGREDIENTS = [
  { id: "lindt", label: "Lindt", price: "+R$ 15" },
  { id: "milka", label: "Milka", price: "+R$ 10" },
  { id: "dubai", label: "Dubai Chocolate", price: "+R$ 25" },
  { id: "alpino", label: "Alpino", price: "+R$ 12" },
  { id: "nutella", label: "Nutella Pure", price: "+R$ 15" },
  { id: "lacreme", label: "La Creme (Cacau Show)", price: "+R$ 18" },
];

const FILLINGS = [
  { id: "nutella", label: "Creme de Nutella", color: "bg-[#5D4037]" },
  { id: "ovomaltine", label: "Crocante Ovomaltine", color: "bg-[#FF9800]" },
  { id: "pistache", label: "Pistache Supremo", color: "bg-[#9CCC65]" },
  { id: "doce-leite", label: "Doce de Leite Argentino", color: "bg-[#D7CCC8]" },
  { id: "ninho", label: "Creme de Leite Ninho", color: "bg-[#FFF9C4]" },
];

export function EggCustomizer() {
  const [step, setStep] = useState("ingredients");
  const [weight, setWeight] = useState([350]);
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [selectedFilling, setSelectedFilling] = useState("nutella");

  const toggleIngredient = (id: string) => {
    setSelectedIngredients(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <section id="customizer" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <motion.span 
            className="text-accent font-bold tracking-widest uppercase text-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            Atelier Virtual
          </motion.span>
          <motion.h2 
            className="text-4xl md:text-5xl font-serif text-primary"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Crie Sua Obra de Arte
          </motion.h2>
          <motion.p 
            className="text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Do sabor à embalagem, cada detalhe é escolhido por você. Personalize o ovo perfeito para presentear quem você ama.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Visual Preview */}
          <motion.div 
            className="relative aspect-square rounded-3xl bg-secondary/30 overflow-hidden flex items-center justify-center border border-border/50 shadow-inner"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            
            <div className="text-center z-10 p-8">
              <div className="w-64 h-80 mx-auto bg-primary/10 rounded-[100px] border-4 border-white shadow-2xl flex items-center justify-center relative overflow-hidden backdrop-blur-sm">
                <div className={`absolute inset-0 opacity-20 ${FILLINGS.find(f => f.id === selectedFilling)?.color}`}></div>
                <span className="text-primary/40 font-serif italic text-xl">Seu Ovo Aqui</span>
                
                {/* Floating Ingredients */}
                {selectedIngredients.map((ing, i) => (
                  <motion.div
                    key={ing}
                    className="absolute bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary shadow-lg border border-primary/10"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, x: Math.random() * 100 - 50, y: Math.random() * 100 - 50 }}
                  >
                    {INGREDIENTS.find(item => item.id === ing)?.label}
                  </motion.div>
                ))}
              </div>
              <div className="mt-8">
                <h3 className="text-2xl font-serif text-primary">Ovo Personalizado</h3>
                <p className="text-muted-foreground">{weight[0]}g • {FILLINGS.find(f => f.id === selectedFilling)?.label}</p>
              </div>
            </div>
          </motion.div>

          {/* Controls */}
          <motion.div 
            className="bg-white rounded-2xl shadow-xl border border-primary/5 p-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Tabs defaultValue="base" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8 bg-secondary/50 p-1 rounded-xl">
                <TabsTrigger value="base" className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-primary font-serif">1. Base & Peso</TabsTrigger>
                <TabsTrigger value="flavors" className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-primary font-serif">2. Sabores</TabsTrigger>
                <TabsTrigger value="personalize" className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-primary font-serif">3. Foto & Toy</TabsTrigger>
              </TabsList>

              <TabsContent value="base" className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Label className="text-lg font-serif text-primary">Peso do Ovo</Label>
                    <span className="text-accent font-bold text-lg">{weight[0]}g</span>
                  </div>
                  <Slider 
                    defaultValue={[350]} 
                    max={500} 
                    min={200} 
                    step={50} 
                    onValueChange={setWeight}
                    className="py-4"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground font-medium uppercase tracking-wider">
                    <span>200g</span>
                    <span>350g</span>
                    <span>500g</span>
                  </div>
                </div>

                <div className="p-4 bg-secondary/30 rounded-xl border border-primary/5 flex gap-4 items-start">
                  <div className="p-2 bg-white rounded-full shadow-sm text-accent">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-sm">Qualidade Suíça Garantida</h4>
                    <p className="text-xs text-muted-foreground mt-1">Nossos ovos utilizam apenas blend de cacau importado e temperagem artesanal.</p>
                  </div>
                </div>
                
                <Button className="w-full mt-4" onClick={() => document.querySelector('[value="flavors"]')?.dispatchEvent(new MouseEvent('click'))}>
                  Próximo Passo
                </Button>
              </TabsContent>

              <TabsContent value="flavors" className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="space-y-4">
                  <Label className="text-lg font-serif text-primary mb-4 block">Escolha o Recheio (Creme)</Label>
                  <RadioGroup value={selectedFilling} onValueChange={setSelectedFilling} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {FILLINGS.map((filling) => (
                      <div key={filling.id}>
                        <RadioGroupItem value={filling.id} id={filling.id} className="peer sr-only" />
                        <Label
                          htmlFor={filling.id}
                          className="flex items-center justify-between p-4 rounded-xl border-2 border-transparent bg-secondary/20 hover:bg-secondary/40 peer-data-[state=checked]:border-accent peer-data-[state=checked]:bg-white cursor-pointer transition-all"
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 rounded-full ${filling.color}`}></div>
                            <span>{filling.label}</span>
                          </div>
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div className="space-y-4">
                  <Label className="text-lg font-serif text-primary mb-4 block">Adicione Ingredientes Premium</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {INGREDIENTS.map((ing) => (
                      <div 
                        key={ing.id}
                        className={`p-3 rounded-xl border transition-all cursor-pointer flex justify-between items-center ${selectedIngredients.includes(ing.id) ? 'border-accent bg-accent/5' : 'border-border hover:border-primary/30'}`}
                        onClick={() => toggleIngredient(ing.id)}
                      >
                        <span className="text-sm font-medium">{ing.label}</span>
                        <span className="text-xs text-muted-foreground">{ing.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="personalize" className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="text-center p-8 border-2 border-dashed border-primary/20 rounded-2xl bg-secondary/10 hover:bg-secondary/20 transition-colors cursor-pointer group">
                  <div className="w-16 h-16 bg-white rounded-full shadow-md flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Upload className="w-8 h-8 text-accent" />
                  </div>
                  <h4 className="font-serif text-xl text-primary mb-2">Envie Sua Foto</h4>
                  <p className="text-sm text-muted-foreground mb-4">Nós transformaremos sua imagem em uma surpresa dentro do ovo!</p>
                  <Button variant="outline" className="border-primary/20 text-primary hover:bg-primary hover:text-white">
                    Selecionar Arquivo
                  </Button>
                </div>

                <div className="bg-gradient-to-br from-accent/10 to-transparent p-6 rounded-xl border border-accent/20">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white rounded-full shadow-sm text-accent">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-primary text-lg">Brinquedo Pai & Filho</h4>
                      <p className="text-sm text-muted-foreground mt-2">
                        Seu ovo virá com uma miniatura 3D baseada na foto enviada. Um presente eterno que vai além do chocolate.
                      </p>
                    </div>
                  </div>
                </div>

                <Button className="w-full h-12 text-lg bg-accent hover:bg-accent/90 shadow-xl shadow-accent/20">
                  Finalizar Criação
                </Button>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </div>
    </section>
  );
}