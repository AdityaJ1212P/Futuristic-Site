import { motion } from "framer-motion";

export function SpeakersSection() {
  const speakers = [
    { name: "Dr. Priya Sharma", title: "AI & Robotics", institution: "IIT Bombay", topic: "Neural Architecture" },
    { name: "E. Musk Persona", title: "Space Technology", institution: "Cosmos Labs", topic: "Interplanetary Transport" },
    { name: "Dr. Arjun Mehta", title: "Quantum Computing", institution: "Q-Systems", topic: "Quantum Supremacy" },
    { name: "Prof. Sarah Chen", title: "Sustainable Engineering", institution: "Global Green", topic: "Zero-Emission Tech" },
  ];

  return (
    <section id="speakers" className="py-24 bg-background relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-cyan-900/10 via-background to-background pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-4xl text-cyan-500 text-glow-cyan mb-16"
        >
          VISIONARIES
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {speakers.map((speaker, i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: i * 0.9, ease: "easeInOut" }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-40 h-40 rounded-full mb-6 relative group">
                <div className="absolute inset-0 rounded-full border-2 border-cyan-500 border-glow-cyan animate-[spin_10s_linear_infinite]" />
                <div className="absolute inset-2 rounded-full bg-gradient-to-br from-cyan-900 to-violet-900 opacity-80" />
              </div>
              <h3 className="font-display text-xl text-cyan-300 mb-1">{speaker.name}</h3>
              <p className="font-sans text-sm text-foreground uppercase tracking-wider mb-1">{speaker.title}</p>
              <p className="font-sans text-xs text-muted-foreground mb-4">{speaker.institution}</p>
              <div className="px-3 py-1 rounded-sm border border-violet-500/50 bg-violet-500/10 text-violet-300 text-xs font-sans uppercase">
                {speaker.topic}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
