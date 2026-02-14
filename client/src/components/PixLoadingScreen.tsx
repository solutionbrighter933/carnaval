import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";

const MESSAGES = [
  (name: string) => `${name}, estamos mandando seu pedido para nossa cozinha agora mesmo!`,
  (name: string) => `${name}, nossos mestres chocolateiros já estão separando os ingredientes...`,
  (name: string) => `${name}, estamos preparando um ovo especial só pra você!`,
  (name: string) => `${name}, quase lá... estamos gerando o seu link de pagamento...`,
  (name: string) => `${name}, seu PIX está sendo gerado com carinho!`,
];

interface PixLoadingScreenProps {
  customerName: string;
  onComplete: () => void;
}

export function PixLoadingScreen({ customerName, onComplete }: PixLoadingScreenProps) {
  const [messageIndex, setMessageIndex] = useState(0);
  const firstName = customerName.split(" ")[0];

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => {
        if (prev < MESSAGES.length - 1) return prev + 1;
        return prev;
      });
    }, 2000);

    const timeout = setTimeout(() => {
      onComplete();
    }, 10000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center"
    >
      <div className="absolute inset-0 overflow-hidden">
        <iframe
          src="https://www.youtube.com/embed/6jsK0BqMae8?autoplay=1&mute=1&loop=1&playlist=6jsK0BqMae8&controls=0&showinfo=0&modestbranding=1&rel=0&playsinline=1"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180%] h-[180%] sm:w-[120%] sm:h-[120%] pointer-events-none"
          allow="autoplay; encrypted-media"
          style={{ filter: "blur(6px) brightness(0.4)" }}
          frameBorder="0"
        />
      </div>

      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 flex flex-col items-center gap-6 px-6 max-w-md text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Loader2 className="w-12 h-12 sm:w-14 sm:h-14 text-white" />
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.p
            key={messageIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="text-white text-base sm:text-lg font-serif leading-relaxed"
          >
            {MESSAGES[messageIndex](firstName)}
          </motion.p>
        </AnimatePresence>

        <div className="flex gap-1.5 mt-4">
          {MESSAGES.map((_, i) => (
            <motion.div
              key={i}
              className={`w-2 h-2 rounded-full ${i <= messageIndex ? "bg-accent" : "bg-white/30"}`}
              animate={i === messageIndex ? { scale: [1, 1.3, 1] } : {}}
              transition={{ duration: 0.6, repeat: Infinity }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
