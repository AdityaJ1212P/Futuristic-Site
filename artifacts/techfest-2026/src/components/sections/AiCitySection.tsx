import { motion } from "framer-motion";
import { Car, Building2, Microchip, Network } from "lucide-react";

export function AiCitySection() {
  const features = [
    { icon: Car, title: "Autonomous Vehicles", desc: "Self-driving logistics and transport systems." },
    { icon: Building2, title: "Smart Infrastructure", desc: "IoT-enabled grids and energy-efficient living." },
    { icon: Microchip, title: "AI Research Hub", desc: "Showcasing breakthroughs in machine learning." },
    { icon: Network, title: "Neural Networks", desc: "Interactive visualization of deep learning." },
  ];

  return (
    <section id="ai-city" className="py-32 relative overflow-hidden bg-black border-b border-cyan-500/30">
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(to right, hsl(195 100% 50% / 0.2) 1px, transparent 1px),
            linear-gradient(to bottom, hsl(195 100% 50% / 0.2) 1px, transparent 1px)
          `,
          backgroundSize: '4rem 4rem',
          transform: 'perspective(500px) rotateX(60deg) translateY(-100px) translateZ(-200px)',
          animation: 'gridMove 10s linear infinite',
        }} />
      </div>

      <style>{`
        @keyframes gridMove {
          0% { transform: perspective(500px) rotateX(60deg) translateY(0) translateZ(-200px); }
          100% { transform: perspective(500px) rotateX(60deg) translateY(4rem) translateZ(-200px); }
        }
      `}</style>

      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-2xl md:text-3xl text-foreground tracking-widest mb-2">AI CITY</h2>
          <h3 className="font-display text-5xl md:text-7xl font-black text-cyan-500 uppercase glitch" data-text="NEURAL METROPOLIS">
            NEURAL METROPOLIS
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="glass p-8 border border-cyan-500/30 hover:border-cyan-400 border-glow-cyan transition-all duration-300 rounded-sm flex items-start gap-6 group"
              >
                <div className="p-4 bg-cyan-500/10 rounded-sm group-hover:bg-cyan-500/20 transition-colors">
                  <Icon className="w-8 h-8 text-cyan-400 group-hover:text-cyan-300" />
                </div>
                <div>
                  <h4 className="font-display text-xl text-cyan-100 mb-2">{feature.title}</h4>
                  <p className="font-sans text-sm text-muted-foreground">{feature.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
