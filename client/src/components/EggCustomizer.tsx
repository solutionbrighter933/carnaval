import { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Upload, Sparkles, Check, ChevronRight, ChevronLeft, ShoppingBag, Loader2, PartyPopper, CreditCard, QrCode, RefreshCw, X, Image as ImageIcon } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { PixLoadingScreen } from "./PixLoadingScreen";
import { PixCheckoutScreen } from "./PixCheckoutScreen";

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

const PRICE_PER_GRAM = 49.89 / 350;

function calculatePrice(weightGrams: number) {
  return Math.round(weightGrams * PRICE_PER_GRAM * 100) / 100;
}

function formatPrice(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function EggCustomizer() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [weight, setWeight] = useState([350]);
  const [selectedChocolate, setSelectedChocolate] = useState("lindt");
  const [selectedFilling, setSelectedFilling] = useState("nutella");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerCpf, setCustomerCpf] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"pix" | "card">("pix");
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [showPixLoading, setShowPixLoading] = useState(false);
  const [showPixCheckout, setShowPixCheckout] = useState(false);
  const [pixApiDone, setPixApiDone] = useState(false);
  const [pixResult, setPixResult] = useState<any>(null);
  const [uploadedPhoto, setUploadedPhoto] = useState<File | null>(null);
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null);
  const [toyImageUrl, setToyImageUrl] = useState<string | null>(null);
  const [eggImageUrl, setEggImageUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const price = calculatePrice(weight[0]);
  const pixPrice = price * 0.7;

  const createOrder = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", "/api/orders", {
        customerName,
        customerPhone,
        customerAddress,
        weight: weight[0],
        chocolate: selectedChocolate,
        filling: selectedFilling,
        paymentMethod,
        photoUrl: null,
        notes: null,
      });
      return res.json();
    },
    onSuccess: () => {
      if (paymentMethod === "card") {
        setOrderSuccess(true);
      }
    },
  });

  const createPixPayment = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", "/api/pix/create", {
        customerName,
        customerPhone,
        customerCpf,
        customerAddress,
        weight: weight[0],
        chocolate: selectedChocolate,
        filling: selectedFilling,
      });
      return res.json();
    },
    onSuccess: (data) => {
      setPixResult(data);
      setPixApiDone(true);
    },
    onError: () => {
      setPixResult({ success: false });
      setPixApiDone(true);
    },
  });

  const generateToy = useMutation({
    mutationFn: async () => {
      if (!uploadedPhoto) throw new Error("Nenhuma foto enviada");
      const formData = new FormData();
      formData.append("photo", uploadedPhoto);
      const res = await fetch("/api/generate-toy", { method: "POST", body: formData });
      if (!res.ok) throw new Error("Erro ao gerar brinquedo");
      return res.json();
    },
    onSuccess: (data) => {
      if (data.success && data.imageUrl) setToyImageUrl(data.imageUrl);
    },
  });

  const generateEgg = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/generate-egg", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chocolate: CHOCOLATES.find(c => c.id === selectedChocolate)?.label || selectedChocolate,
          filling: FILLINGS.find(f => f.id === selectedFilling)?.label || selectedFilling,
          weight: weight[0],
        }),
      });
      if (!res.ok) throw new Error("Erro ao gerar imagem do ovo");
      return res.json();
    },
    onSuccess: (data) => {
      if (data.success && data.imageUrl) setEggImageUrl(data.imageUrl);
    },
  });

  const [photoError, setPhotoError] = useState<string | null>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoError(null);
    const validTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!validTypes.includes(file.type)) {
      setPhotoError("Formato inválido. Use JPG, PNG ou WebP.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setPhotoError("Arquivo muito grande. Máximo 5MB.");
      return;
    }
    if (photoPreviewUrl) URL.revokeObjectURL(photoPreviewUrl);
    setUploadedPhoto(file);
    setPhotoPreviewUrl(URL.createObjectURL(file));
    setToyImageUrl(null);
    generateToy.reset();
  };

  const removePhoto = () => {
    if (photoPreviewUrl) URL.revokeObjectURL(photoPreviewUrl);
    setUploadedPhoto(null);
    setPhotoPreviewUrl(null);
    setToyImageUrl(null);
    setPhotoError(null);
    generateToy.reset();
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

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

  const [pixLoadingTimerDone, setPixLoadingTimerDone] = useState(false);

  const handlePixLoadingComplete = useCallback(() => {
    setPixLoadingTimerDone(true);
  }, []);

  useEffect(() => {
    if (pixLoadingTimerDone && pixApiDone) {
      setShowPixLoading(false);
      setShowPixCheckout(true);
    }
  }, [pixLoadingTimerDone, pixApiDone]);

  const handleSubmit = () => {
    if (!customerName.trim() || !customerPhone.trim() || !customerAddress.trim() || (paymentMethod === "pix" && !customerCpf.trim())) return;

    if (paymentMethod === "pix") {
      setShowPixLoading(true);
      createOrder.mutate();
      createPixPayment.mutate();
    } else {
      createOrder.mutate();
    }
  };

  const resetForm = () => {
    setOrderSuccess(false);
    setShowPixCheckout(false);
    setPixLoadingTimerDone(false);
    setCurrentStepIndex(0);
    setWeight([350]);
    setSelectedChocolate("lindt");
    setSelectedFilling("nutella");
    setCustomerName("");
    setCustomerPhone("");
    setCustomerCpf("");
    setCustomerAddress("");
    setPaymentMethod("pix");
    setPixApiDone(false);
    setPixResult(null);
    setUploadedPhoto(null);
    setPhotoPreviewUrl(null);
    setToyImageUrl(null);
    setEggImageUrl(null);
  };

  if (showPixLoading) {
    return <PixLoadingScreen customerName={customerName} onComplete={handlePixLoadingComplete} />;
  }

  if (showPixCheckout) {
    return (
      <PixCheckoutScreen
        pixResult={pixResult}
        customerName={customerName}
        amount={pixPrice}
        onNewOrder={resetForm}
      />
    );
  }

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
            <div className="bg-secondary/30 rounded-xl p-3 text-sm">
              <span className="text-muted-foreground">Valor: </span>
              <strong className="text-primary">
                {formatPrice(price)}
              </strong>
              <span className="text-muted-foreground"> via Cartão</span>
            </div>
            <Button
              data-testid="button-new-order"
              className="rounded-xl bg-accent hover:bg-accent/90 text-white mt-4 w-full sm:w-auto"
              onClick={resetForm}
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
                    value={weight}
                    onValueChange={setWeight}
                    className="cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] sm:text-xs text-muted-foreground font-medium mt-3 uppercase">
                    <span>200g</span>
                    <span>350g</span>
                    <span>500g</span>
                  </div>
                </div>

                <div className="bg-secondary/30 rounded-xl p-3 sm:p-4 text-center space-y-1">
                  <span className="text-xs text-muted-foreground">Valor do ovo</span>
                  <motion.div
                    key={weight[0]}
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-xl sm:text-2xl font-bold text-primary"
                    data-testid="text-price"
                  >
                    {formatPrice(price)}
                  </motion.div>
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

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={handlePhotoUpload}
                  data-testid="input-photo-file"
                />

                {!photoPreviewUrl ? (
                  <div
                    className="border-2 border-dashed border-primary/15 rounded-2xl bg-secondary/10 p-5 sm:p-6 text-center cursor-pointer hover:bg-secondary/20 active:scale-[0.98] transition-all"
                    data-testid="button-upload-photo"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-3 border border-primary/10 shadow-sm">
                      <Upload className="w-5 h-5 text-accent" />
                    </div>
                    <span className="text-sm font-medium text-primary/70">Toque para enviar foto</span>
                    <span className="text-[10px] text-muted-foreground block mt-1">JPG, PNG até 5MB</span>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="relative rounded-2xl overflow-hidden border border-primary/10">
                      <img
                        src={photoPreviewUrl}
                        alt="Foto enviada"
                        className="w-full h-40 object-cover"
                        data-testid="img-photo-preview"
                      />
                      <button
                        className="absolute top-2 right-2 w-7 h-7 bg-black/50 rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
                        onClick={removePhoto}
                        data-testid="button-remove-photo"
                      >
                        <X className="w-4 h-4 text-white" />
                      </button>
                    </div>

                    {!toyImageUrl && !generateToy.isPending && (
                      <Button
                        data-testid="button-generate-toy"
                        className="w-full rounded-xl bg-accent hover:bg-accent/90 text-white h-11"
                        onClick={() => generateToy.mutate()}
                      >
                        <Sparkles className="w-4 h-4 mr-2" />
                        Gerar Boneco 3D com IA
                      </Button>
                    )}

                    {generateToy.isPending && (
                      <div className="bg-accent/5 rounded-xl p-4 text-center border border-accent/15">
                        <Loader2 className="w-6 h-6 text-accent animate-spin mx-auto mb-2" />
                        <p className="text-sm font-medium text-primary/70">Gerando boneco personalizado...</p>
                        <p className="text-[10px] text-muted-foreground mt-1">Isso pode levar até 30 segundos</p>
                      </div>
                    )}

                    {generateToy.isError && (
                      <div className="bg-red-50 rounded-xl p-3 text-center border border-red-200">
                        <p className="text-sm text-red-600 mb-2">Erro ao gerar boneco. Tente novamente.</p>
                        <Button
                          size="sm"
                          variant="outline"
                          className="rounded-lg text-xs border-red-200 text-red-600"
                          onClick={() => generateToy.mutate()}
                          data-testid="button-retry-toy"
                        >
                          <RefreshCw className="w-3 h-3 mr-1" /> Tentar Novamente
                        </Button>
                      </div>
                    )}

                    {toyImageUrl && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="space-y-3"
                      >
                        <div className="rounded-2xl overflow-hidden border-2 border-accent/20 shadow-lg">
                          <img
                            src={toyImageUrl}
                            alt="Boneco 3D gerado"
                            className="w-full h-48 object-contain bg-white"
                            data-testid="img-toy-preview"
                          />
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1 rounded-lg text-xs"
                            onClick={() => { setToyImageUrl(null); generateToy.mutate(); }}
                            data-testid="button-regenerate-toy"
                          >
                            <RefreshCw className="w-3 h-3 mr-1" /> Gerar Outro
                          </Button>
                          <Button
                            size="sm"
                            className="flex-1 rounded-lg text-xs bg-accent hover:bg-accent/90 text-white"
                            onClick={() => fileInputRef.current?.click()}
                            data-testid="button-change-photo"
                          >
                            <Upload className="w-3 h-3 mr-1" /> Trocar Foto
                          </Button>
                        </div>
                      </motion.div>
                    )}
                  </div>
                )}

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
                  <p className="text-[11px] sm:text-xs text-muted-foreground mt-1">Preencha para finalizar</p>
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
                    <Label className="text-[11px] text-muted-foreground mb-1.5 block">Telefone / WhatsApp</Label>
                    <Input
                      data-testid="input-phone"
                      placeholder="(11) 99999-9999"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="rounded-xl h-11 text-sm"
                    />
                  </div>
                  {paymentMethod === "pix" && (
                    <div>
                      <Label className="text-[11px] text-muted-foreground mb-1.5 block">CPF</Label>
                      <Input
                        data-testid="input-cpf"
                        placeholder="000.000.000-00"
                        value={customerCpf}
                        onChange={(e) => setCustomerCpf(e.target.value)}
                        className="rounded-xl h-11 text-sm"
                      />
                    </div>
                  )}
                  <div>
                    <Label className="text-[11px] text-muted-foreground mb-1.5 block">Endereço de Entrega</Label>
                    <Input
                      data-testid="input-address"
                      placeholder="Rua, número, bairro, cidade"
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      className="rounded-xl h-11 text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <Label className="text-[11px] text-muted-foreground block">Forma de Pagamento</Label>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div
                      data-testid="button-payment-pix"
                      onClick={() => setPaymentMethod("pix")}
                      className={`relative p-3 sm:p-4 rounded-xl border-2 cursor-pointer transition-all active:scale-[0.98] text-center ${paymentMethod === "pix" ? "border-green-500 bg-green-50 shadow-md" : "border-transparent bg-secondary/20 hover:bg-secondary/30"}`}
                    >
                      {paymentMethod === "pix" && (
                        <div className="absolute top-2 right-2 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                      )}
                      <QrCode className={`w-6 h-6 mx-auto mb-1.5 ${paymentMethod === "pix" ? "text-green-600" : "text-primary/50"}`} />
                      <span className="font-bold text-sm text-primary block">PIX</span>
                      <span className="text-[10px] text-green-600 font-bold block mt-0.5">30% OFF</span>
                      <span className="text-[10px] text-muted-foreground block">1ª compra</span>
                    </div>
                    <div
                      data-testid="button-payment-card"
                      onClick={() => setPaymentMethod("card")}
                      className={`relative p-3 sm:p-4 rounded-xl border-2 cursor-pointer transition-all active:scale-[0.98] text-center ${paymentMethod === "card" ? "border-accent bg-accent/5 shadow-md" : "border-transparent bg-secondary/20 hover:bg-secondary/30"}`}
                    >
                      {paymentMethod === "card" && (
                        <div className="absolute top-2 right-2 w-5 h-5 bg-accent rounded-full flex items-center justify-center">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                      )}
                      <CreditCard className={`w-6 h-6 mx-auto mb-1.5 ${paymentMethod === "card" ? "text-accent" : "text-primary/50"}`} />
                      <span className="font-bold text-sm text-primary block">Cartão</span>
                      <span className="text-[10px] text-muted-foreground block mt-0.5">À vista</span>
                      <span className="text-[10px] text-muted-foreground block">Sem desconto</span>
                    </div>
                  </div>
                </div>

                {!eggImageUrl && !generateEgg.isPending && (
                  <Button
                    data-testid="button-generate-egg"
                    variant="outline"
                    className="w-full rounded-xl h-11 border-accent/30 text-accent hover:bg-accent/5"
                    onClick={() => generateEgg.mutate()}
                  >
                    <ImageIcon className="w-4 h-4 mr-2" />
                    Visualizar Meu Ovo com IA
                  </Button>
                )}

                {generateEgg.isPending && (
                  <div className="bg-accent/5 rounded-xl p-3 text-center border border-accent/15">
                    <Loader2 className="w-5 h-5 text-accent animate-spin mx-auto mb-1.5" />
                    <p className="text-xs font-medium text-primary/70">Gerando visualização do ovo...</p>
                  </div>
                )}

                {eggImageUrl && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="rounded-2xl overflow-hidden border-2 border-accent/20 shadow-lg"
                  >
                    <img
                      src={eggImageUrl}
                      alt="Visualização do ovo"
                      className="w-full h-44 object-contain bg-white"
                      data-testid="img-egg-preview"
                    />
                  </motion.div>
                )}

                <div className="bg-secondary/30 rounded-xl p-3 space-y-2">
                  <p className="text-[11px] font-bold text-primary/70 uppercase tracking-wider">Resumo do Pedido</p>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="text-[10px] bg-white px-2 py-1 rounded-full border border-primary/10 text-primary/80 font-medium">{weight[0]}g</span>
                    <span className="text-[10px] bg-white px-2 py-1 rounded-full border border-primary/10 text-primary/80 font-medium">{CHOCOLATES.find(c => c.id === selectedChocolate)?.label}</span>
                    <span className="text-[10px] bg-white px-2 py-1 rounded-full border border-primary/10 text-primary/80 font-medium">{FILLINGS.find(f => f.id === selectedFilling)?.label}</span>
                    <span className="text-[10px] bg-white px-2 py-1 rounded-full border border-primary/10 text-primary/80 font-medium">{paymentMethod === "pix" ? "PIX" : "Cartão"}</span>
                  </div>
                  <div className="flex items-center justify-between pt-1.5 border-t border-primary/5">
                    <span className="text-xs text-muted-foreground">Total:</span>
                    <div className="text-right">
                      {paymentMethod === "pix" ? (
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground line-through">{formatPrice(price)}</span>
                          <span className="text-base font-bold text-green-600" data-testid="text-final-price">{formatPrice(pixPrice)}</span>
                        </div>
                      ) : (
                        <span className="text-base font-bold text-primary" data-testid="text-final-price">{formatPrice(price)}</span>
                      )}
                    </div>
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
                disabled={createOrder.isPending || !customerName.trim() || !customerPhone.trim() || !customerAddress.trim()}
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
