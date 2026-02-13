import { motion } from "framer-motion";

export function MeltingDivider({ inverted = false }: { inverted?: boolean }) {
  return (
    <div className={`relative w-full h-24 md:h-32 overflow-hidden pointer-events-none z-10 ${inverted ? 'rotate-180 -mt-1' : '-mb-1'}`}>
      <motion.svg
        viewBox="0 0 1440 320"
        className="absolute w-full h-full text-primary fill-current"
        preserveAspectRatio="none"
        initial={{ y: inverted ? 10 : -10 }}
        whileInView={{ y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <path d="M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,213.3C672,192,768,128,864,128C960,128,1056,192,1152,208C1248,224,1344,192,1392,176L1440,160L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
      </motion.svg>
    </div>
  );
}