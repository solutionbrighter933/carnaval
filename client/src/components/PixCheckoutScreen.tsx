import { useState } from "react";
import { motion } from "framer-motion";
import { QrCode as QrCodeIcon, Copy, Check, ShieldCheck, Clock, ArrowLeft, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QRCodeSVG } from "qrcode.react";

interface PixCheckoutScreenProps {
  pixResult: any;
  customerName: string;
  amount: number;
  onNewOrder: () => void;
}

function formatPrice(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function PixCheckoutScreen({ pixResult, customerName, amount, onNewOrder }: PixCheckoutScreenProps) {
  const [copied, setCopied] = useState(false);
  const firstName = customerName.split(" ")[0];

  const hasError = !pixResult || pixResult.success === false;
  const pixCode = pixResult?.pixCode || pixResult?.qrCode || "";

  const handleCopy = async () => {
    if (!pixCode) return;
    try {
      await navigator.clipboard.writeText(pixCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = pixCode;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  if (hasError) {
    return (
      <section id="customizer" className="py-8 sm:py-12 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl shadow-2xl border border-red-200 p-5 sm:p-8 max-w-md mx-auto text-center space-y-5"
          >
            <div className="w-14 h-14 bg-red-50 rounded-full flex items-center justify-center mx-auto border border-red-200">
              <AlertTriangle className="w-7 h-7 text-red-500" data-testid="icon-pix-error" />
            </div>
            <h3 className="text-xl sm:text-2xl font-serif text-primary" data-testid="text-pix-error-title">
              Erro ao gerar PIX
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {firstName}, não foi possível gerar seu pagamento PIX neste momento. Por favor, tente novamente.
            </p>
            <Button
              data-testid="button-retry-order"
              onClick={onNewOrder}
              className="w-full rounded-xl h-12 bg-accent hover:bg-accent/90 text-white font-bold text-sm gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Tentar Novamente
            </Button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="customizer" className="py-8 sm:py-12 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl shadow-2xl border border-accent/20 p-5 sm:p-8 max-w-md mx-auto space-y-5"
        >
          <div className="text-center space-y-2">
            <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center mx-auto border border-green-200">
              <QrCodeIcon className="w-7 h-7 text-green-600" />
            </div>
            <h3 className="text-xl sm:text-2xl font-serif text-primary" data-testid="text-pix-checkout-title">
              Pagamento PIX
            </h3>
            <p className="text-sm text-muted-foreground">
              {firstName}, escaneie o QR Code ou copie o código para pagar
            </p>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-2xl p-4 text-center space-y-1">
            <span className="text-xs text-green-700 font-medium uppercase tracking-wider">Valor com 30% OFF</span>
            <div className="text-2xl sm:text-3xl font-bold text-green-700" data-testid="text-pix-amount">
              {formatPrice(amount)}
            </div>
          </div>

          {pixCode && (
            <div className="flex justify-center" data-testid="img-pix-qrcode">
              <div className="bg-white border-2 border-primary/10 rounded-2xl p-4 shadow-sm">
                <QRCodeSVG
                  value={pixCode}
                  size={224}
                  level="M"
                  bgColor="#ffffff"
                  fgColor="#1a1a1a"
                />
              </div>
            </div>
          )}

          {pixCode && (
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-primary/60 uppercase tracking-wider block">
                PIX Copia e Cola
              </label>
              <div className="relative">
                <div className="bg-secondary/30 border border-primary/10 rounded-xl p-3 pr-12 text-xs text-primary/70 font-mono break-all max-h-20 overflow-y-auto" data-testid="text-pix-code">
                  {pixCode}
                </div>
                <Button
                  data-testid="button-copy-pix"
                  size="icon"
                  variant="ghost"
                  onClick={handleCopy}
                  className="absolute top-1/2 -translate-y-1/2 right-2 h-8 w-8 rounded-lg hover:bg-green-100"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-green-600" />
                  ) : (
                    <Copy className="w-4 h-4 text-primary/50" />
                  )}
                </Button>
              </div>
              {copied && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs text-green-600 font-medium text-center"
                >
                  Código copiado!
                </motion.p>
              )}
            </div>
          )}

          <Button
            data-testid="button-copy-pix-full"
            onClick={handleCopy}
            className="w-full rounded-xl h-12 bg-green-600 hover:bg-green-700 text-white font-bold text-sm gap-2"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                Código Copiado!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copiar Código PIX
              </>
            )}
          </Button>

          <div className="space-y-2 pt-2">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
              <span>O código PIX expira em 30 minutos</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
              <span>Pagamento seguro via PIX - Banco Central do Brasil</span>
            </div>
          </div>

          <div className="pt-2 border-t border-primary/5">
            <Button
              data-testid="button-new-order-pix"
              variant="ghost"
              onClick={onNewOrder}
              className="w-full rounded-xl text-sm text-primary/60 hover:text-primary gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Fazer Outro Pedido
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
