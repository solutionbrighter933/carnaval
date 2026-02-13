import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Upload, Sparkles, Check, ChevronRight, ChevronLeft, ShoppingBag, Loader2, PartyPopper } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

const CHOCOLATES = [
  { id: "lindt", label: "Lindt", desc: "Suíço Premium", color: "bg-[#8B4513]" },
  { id: "milka", label: "Milka", desc: "Alpino Suave", color: "bg-[#7B5EA7]" },
  { id: "dubai", label: "Dubai", desc: "Pistache & Kunafa", color: "bg-[#C8A951]" },
  { id: "alpino", label: "Alpino", desc: "Cremoso Nacional", color: "bg-[#6B3A2A]" },
  { id: "nutella", label: "Nutella", desc: "Avelã Italiana", color: "bg-[#5D4037]" },
  { id: "lacreme", label: "La Creme", desc: "Branco Sofisticado", color: "bg-[#D7CCC8]" },
];

const FILLINGS = [
  { id: "nutella", label: "Nutella", color: "bg-[#5D4037]" },
  { id: "ovomaltine", label: "Ovomaltine", color: "bg-[#FF9800]" },
  { id: "pistache", label: "Pistache", color: "bg-[#9CCC65]" },
  { id: "doce-leite", label: "Doce Leite", color: "bg-[#D7CCC8]" },
  { id: "ninho", label: "Leite Ninho", color: "bg-[#FFF9C4]" },
];

const STEPS = [
  { id: "size", title: "Peso" },
  { id: "chocolate", title: "Chocolate" },
  { id: "toy", title: "Foto" },
  { id: "filling", title: "Recheio" },
  { id: "info", title: "Dados" },
];

export function EggCustomizer() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [weight, setWeight] = useState([350]);
  const [selectedChocolate, setSelectedChocolate] = useState("lindt");
  const [selectedFilling, setSelectedFilling] = useState("nutella");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [orderSuccess, setOrderSuccess] = useState(false);

  const createOrder = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", "/api/orders", {
        customerName,
        customerPhone,
        weight: weight[0],
        chocolate: selectedChocolate,
        filling: selectedFilling,
        notes: notes || null,
        photoUrl: null,
      });
      return res.json();
    },
    onSuccess: () => {
      setOrderSuccess(true);
    },
  });

  const nextStep = () => {
    if (currentStepIndex < STEPS.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
      document.getElementById("customizer-card")?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const prevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    if (!customerName.trim() || !customerPhone.trim()) return;
    createOrder.mutate();
  };

  if (orderSuccess) {
    return (
      <section id="customizer" className="py-12 sm:py-16 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl shadow-2xl border border-accent/20 p-6 sm:p-8 max-w-md mx-auto text-center space-y-4"
          >
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
              <PartyPopper className="w-7 h-7 sm:w-8 sm:h-8 text-accent" />
            </div>
            <h3 className="text-xl sm:text-2xl font-serif text-primary" data-testid="text-order-success">Pedido Recebido!</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Obrigado, <strong>{customerName}</strong>! Entraremos em contato pelo WhatsApp para confirmar seu ovo de <strong>{weight[0]}g</strong> de chocolate <strong>{CHOCOLATES.find(c => c.id === selectedChocolate)?.label}</strong> com recheio de <strong>{FILLINGS.find(f => f.id === selectedFilling)?.label}</strong>.
            </p>
            <Button
              data-testid="button-new-order"
              className="rounded-xl bg-accent hover:bg-accent/90 text-white mt-4 w-full sm:w-auto"
              onClick={() => {
                setOrderSuccess(false);
                setCurrentStepIndex(0);
                setWeight([350]);
                setSelectedChocolate("lindt");
                setSelectedFilling("nutella");
                setCustomerName("");
                setCustomerPhone("");
                setNotes("");
              }}
            >
              Fazer Outro Pedido
            </Button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="customizer" className="py-10 sm:py-16 relative">
      <div className="container mx-auto px-4 max-w-lg">
        <div className="text-center mb-6 sm:mb-8">
          <span className="text-accent font-bold tracking-widest uppercase text-[10px] sm:text-xs">Atelier Virtual</span>
          <h2 className="text-2xl sm:text-3xl font-serif text-primary mt-1 sm:mt-2">Seu Ovo, Sua Arte</h2>
        </div>

        <div className="flex justify-between mb-6 sm:mb-8 relative px-1">
          <div className="absolute top-4 left-[10%] right-[10%] h-0.5 bg-primary/10 -z-10 rounded-full"></div>
          {STEPS.map((step, idx) => (
            <div 
              key={step.id} 
              className={`flex flex-col items-center gap-1 transition-all cursor-pointer ${idx <= currentStepIndex ? 'opacity-100' : 'opacity-40'}`}
              onClick={() => idx <= currentStepIndex && setCurrentStepIndex(idx)}
              data-testid={`step-${step.id}`}
            >
              <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-bold transition-all shadow-sm border ${idx === currentStepIndex ? 'bg-accent text-white scale-110 border-accent' : idx < currentStepIndex ? 'bg-primary text-white border-primary' : 'bg-white text-primary/50 border-primary/20'}`}>
                {idx < currentStepIndex ? <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> : idx + 1}
              </div>
              <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-primary/60">{step.title}</span>
            </div>
          ))}
        </div>

        <div id="customizer-card" className="bg-white rounded-2xl shadow-xl border border-primary/5 p-5 sm:p-6 flex flex-col">
          <AnimatePresence mode="wait">
            {currentStepIndex === 0 && (
              <motion.div 
                key="step-size"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-5"
              >
                <div className="text-center space-y-2">
                  <Label className="text-base sm:text-lg font-serif text-primary">Escolha o Peso</Label>
                  <div className="text-3xl sm:text-4xl font-bold text-accent" data-testid="text-weight">{weight[0]}g</div>
                </div>
                
                <div className="px-2 sm:px-4 py-6">
                  <Slider 
                    data-testid="input-weight"
                    defaultValue={[350]} 
                    max={500} 
                    min={200} 
                    step={50} 
                    onValueChange={setWeight}
                    className="cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] sm:text-xs text-muted-foreground font-medium mt-3 uppercase">
                    <span>200g</span>
                    <span>350g</span>
                    <span>500g</span>
                  </div>
                </div>

                <div className="bg-secondary/30 rounded-xl p-3 sm:p-4 text-center">
                  <span className="text-xs text-muted-foreground">Preço base a partir de</span>
                  <div className="text-lg sm:text-xl font-bold text-primary mt-1">R$ {(weight[0] * 0.5).toFixed(0)},00</div>
                </div>
              </motion.div>
            )}

            {currentStepIndex === 1 && (
              <motion.div 
                key="step-chocolate"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div className="text-center">
                  <Label className="text-base sm:text-lg font-serif text-primary block">Chocolate Base</Label>
                  <p className="text-[11px] sm:text-xs text-muted-foreground mt-1">A matéria-prima do seu ovo</p>
                </div>
                <div className="grid grid-cols-1 gap-2.5 max-h-[280px] overflow-y-auto pr-1 custom-scrollbar">
                  {CHOCOLATES.map((choc) => (
                    <div 
                      key={choc.id}
                      data-testid={`button-chocolate-${choc.id}`}
                      onClick={() => setSelectedChocolate(choc.id)}
                      className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all cursor-pointer active:scale-[0.98] ${selectedChocolate === choc.id ? 'border-accent bg-accent/5 shadow-md' : 'border-transparent bg-secondary/20 hover:bg-secondary/30'}`}
                    >
                      <div className={`w-10 h-10 rounded-xl shadow-inner border border-black/10 flex-shrink-0 ${choc.color}`}></div>
                      <div className="flex-1 min-w-0">
                        <span className="font-bold text-sm text-primary block">{choc.label}</span>
                        <span className="text-[11px] text-muted-foreground">{choc.desc}</span>
                      </div>
                      {selectedChocolate === choc.id && (
                        <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                          <Check className="w-3.5 h-3.5 text-white" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {currentStepIndex === 2 && (
              <motion.div 
                key="step-toy"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-5"
              >
                <div className="text-center">
                  <Label className="text-base sm:text-lg font-serif text-primary">Brinquedo Personalizado</Label>
                  <p className="text-[11px] sm:text-xs text-muted-foreground mt-1">Transforme uma foto em um boneco 3D</p>
                </div>
                
                <div className="border-2 border-dashed border-primary/15 rounded-2xl bg-secondary/10 p-5 sm:p-6 text-center cursor-pointer hover:bg-secondary/20 active:scale-[0.98] transition-all" data-testid="button-upload-photo">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-3 border border-primary/10 shadow-sm">
                    <Upload className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-sm font-medium text-primary/70">Toque para enviar foto</span>
                  <span className="text-[10px] text-muted-foreground block mt-1">JPG, PNG até 5MB</span>
                </div>

                <div className="bg-gradient-to-r from-accent/10 to-transparent p-3.5 rounded-xl border border-accent/15 flex gap-3 items-start">
                  <Sparkles className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                  <p className="text-[11px] sm:text-xs text-primary/70 leading-relaxed">
                    Inclui modelagem 3D exclusiva "Tal Pai, Tal Filho" baseada na sua foto.
                  </p>
                </div>
              </motion.div>
            )}

            {currentStepIndex === 3 && (
              <motion.div 
                key="step-filling"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div className="text-center">
                  <Label className="text-base sm:text-lg font-serif text-primary block">Recheio Cremoso</Label>
                  <p className="text-[11px] sm:text-xs text-muted-foreground mt-1">Escolha o recheio do seu ovo</p>
                </div>
                <div className="grid grid-cols-1 gap-2.5 max-h-[280px] overflow-y-auto pr-1 custom-scrollbar">
                  {FILLINGS.map((filling) => (
                    <div 
                      key={filling.id}
                      data-testid={`button-filling-${filling.id}`}
                      onClick={() => setSelectedFilling(filling.id)}
                      className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all cursor-pointer active:scale-[0.98] ${selectedFilling === filling.id ? 'border-accent bg-accent/5 shadow-md' : 'border-transparent bg-secondary/20 hover:bg-secondary/30'}`}
                    >
                      <div className={`w-10 h-10 rounded-full shadow-inner border border-black/10 flex-shrink-0 ${filling.color}`}></div>
                      <span className="font-bold text-sm flex-1 text-primary">{filling.label}</span>
                      {selectedFilling === filling.id && (
                        <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                          <Check className="w-3.5 h-3.5 text-white" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {currentStepIndex === 4 && (
              <motion.div 
                key="step-info"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div className="text-center">
                  <Label className="text-base sm:text-lg font-serif text-primary block">Seus Dados</Label>
                  <p className="text-[11px] sm:text-xs text-muted-foreground mt-1">Para entrarmos em contato</p>
                </div>
                <div className="space-y-3">
                  <div>
                    <Label className="text-[11px] text-muted-foreground mb-1.5 block">Nome Completo</Label>
                    <Input
                      data-testid="input-name"
                      placeholder="Seu nome"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="rounded-xl h-11 text-sm"
                    />
                  </div>
                  <div>
                    <Label className="text-[11px] text-muted-foreground mb-1.5 block">WhatsApp</Label>
                    <Input
                      data-testid="input-phone"
                      placeholder="(11) 99999-9999"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="rounded-xl h-11 text-sm"
                    />
                  </div>
                  <div>
                    <Label className="text-[11px] text-muted-foreground mb-1.5 block">Observações (opcional)</Label>
                    <Textarea
                      data-testid="input-notes"
                      placeholder="Alguma observação especial?"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="rounded-xl resize-none text-sm"
                      rows={3}
                    />
                  </div>
                </div>

                <div className="bg-secondary/30 rounded-xl p-3 space-y-1.5">
                  <p className="text-[11px] font-bold text-primary/70 uppercase tracking-wider">Resumo do Pedido</p>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="text-[10px] bg-white px-2 py-1 rounded-full border border-primary/10 text-primary/80 font-medium">{weight[0]}g</span>
                    <span className="text-[10px] bg-white px-2 py-1 rounded-full border border-primary/10 text-primary/80 font-medium">{CHOCOLATES.find(c => c.id === selectedChocolate)?.label}</span>
                    <span className="text-[10px] bg-white px-2 py-1 rounded-full border border-primary/10 text-primary/80 font-medium">{FILLINGS.find(f => f.id === selectedFilling)?.label}</span>
                  </div>
                </div>

                {createOrder.isError && (
                  <p className="text-sm text-red-500 text-center" data-testid="text-order-error">
                    Erro ao enviar pedido. Tente novamente.
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
          
          <div className="flex gap-2.5 sm:gap-3 mt-6 pt-4 border-t border-border">
            <Button 
              data-testid="button-prev"
              variant="outline" 
              className="flex-1 rounded-xl h-11 sm:h-12 text-sm" 
              onClick={prevStep}
              disabled={currentStepIndex === 0}
            >
              <ChevronLeft className="w-4 h-4 mr-1" /> Voltar
            </Button>
            
            {currentStepIndex === STEPS.length - 1 ? (
              <Button
                data-testid="button-submit-order"
                className="flex-[2] rounded-xl bg-accent hover:bg-accent/90 text-white shadow-lg shadow-accent/20 h-11 sm:h-12 text-sm"
                onClick={handleSubmit}
                disabled={createOrder.isPending || !customerName.trim() || !customerPhone.trim()}
              >
                {createOrder.isPending ? (
                  <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Enviando...</>
                ) : (
                  <><ShoppingBag className="w-4 h-4 mr-2" /> Encomendar</>
                )}
              </Button>
            ) : (
              <Button data-testid="button-next" className="flex-[2] rounded-xl bg-primary hover:bg-primary/90 text-white h-11 sm:h-12 text-sm" onClick={nextStep}>
                Próximo <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
