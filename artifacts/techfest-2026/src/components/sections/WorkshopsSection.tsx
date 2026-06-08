import { motion } from "framer-motion";
import { Brain, Plane, Cpu, CarFront, Stethoscope, Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function WorkshopsSection() {
  const workshops = [
    { title: "Deep Learning Bootcamp", duration: "3 days", level: "Advanced", icon: Brain },
    { title: "Drone Swarm Engineering", duration: "2 days", level: "Intermediate", icon: Plane },
    { title: "Quantum Computing Fundamentals", duration: "1 day", level: "Beginner", icon: Cpu },
    { title: "Autonomous Vehicle Dev", duration: "2 days", level: "Advanced", icon: CarFront },
    { title: "Biomedical Prototyping", duration: "1 day", level: "Intermediate", icon: Stethoscope },
    { title: "Blockchain & Web3", duration: "1 day", level: "Beginner", icon: Link2 },
  ];

  return (
    <section id="workshops" className="py-24 bg-[#000510] relative border-t border-cyan-500/20">
      <div className="container mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="font-display text-4xl text-right text-cyan-500 text-glow-cyan mb-16"
        >
          WORKSHOPS — HACK THE FUTURE
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workshops.map((ws, i) => {
            const Icon = ws.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass relative rounded-sm p-6 overflow-hidden group"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-violet-500 opacity-50 group-hover:opacity-100 transition-opacity" />
                
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-cyan-500/10 rounded-sm">
                    <Icon className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div className="flex flex-col gap-2 items-end">
                    <span className="text-[10px] uppercase font-sans tracking-widest text-muted-foreground border border-muted-foreground/30 px-2 py-0.5 rounded-sm">{ws.duration}</span>
                    <span className={`text-[10px] uppercase font-sans tracking-widest px-2 py-0.5 rounded-sm ${ws.level === 'Advanced' ? 'text-destructive border border-destructive/50' : ws.level === 'Intermediate' ? 'text-orange-400 border border-orange-400/50' : 'text-green-400 border border-green-400/50'}`}>
                      {ws.level}
                    </span>
                  </div>
                </div>

                <h3 className="font-display text-lg text-foreground mb-6">{ws.title}</h3>
                
                <Button 
                  className="w-full font-display bg-transparent border border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/20 rounded-none uppercase tracking-widest text-xs"
                  data-testid={`btn-workshop-${i}`}
                >
                  Register
                </Button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
