import { motion } from "framer-motion";
import { Car, Dna, Rocket, Cpu } from "lucide-react";

export function ExhibitionsSection() {
  const exhibitions = [
    { icon: Car, title: "Future of Mobility", desc: "Autonomous vehicles and hyperloop concepts." },
    { icon: Dna, title: "BioTech Horizons", desc: "Genetic engineering and synthetic biology displays." },
    { icon: Rocket, title: "Space Systems", desc: "Next-generation propulsion and habitat models." },
    { icon: Cpu, title: "Quantum Computing", desc: "Superconducting qubit processors in action." },
  ];

  return (
    <section id="exhibitions" className="py-24 bg-[#000510] relative overflow-hidden border-y border-violet-500/20">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-violet-900/40 via-background to-background" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-display text-4xl text-center text-violet-400 text-glow-violet mb-16"
        >
          EXHIBITIONS — FRONTIER SHOWCASE
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {exhibitions.map((ex, i) => {
            const Icon = ex.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="glass p-8 border-t-2 border-t-violet-500 hover:border-glow-violet transition-all duration-500 group"
              >
                <Icon className="w-12 h-12 text-violet-400 mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="font-display text-lg text-foreground mb-3">{ex.title}</h3>
                <p className="font-sans text-sm text-muted-foreground">{ex.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
