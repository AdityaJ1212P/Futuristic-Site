import { motion } from "framer-motion";

export function SponsorsSection() {
  const presenting = [{ name: "NEXUS CORP", category: "Presenting" }];
  const gold = [
    { name: "AERO DYNAMICS", category: "Gold" },
    { name: "QUANTUM SYSTEMS", category: "Gold" },
    { name: "NEURAL LOGIC", category: "Gold" },
  ];
  const silver = [
    { name: "CYBERDYNE", category: "Silver" },
    { name: "SYNTHETIC BIO", category: "Silver" },
    { name: "ROBO WORKS", category: "Silver" },
    { name: "SPACE LABS", category: "Silver" },
    { name: "ECO TECH", category: "Silver" },
    { name: "HOLO VISION", category: "Silver" },
  ];

  const renderSponsor = (sponsor: any, index: number, sizeClass: string, textClass: string) => (
    <motion.div
      key={index}
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 3, repeat: Infinity, delay: index * 0.2, ease: "easeInOut" }}
      className={`glass border border-cyan-500/20 hover:border-cyan-500/50 rounded-sm flex flex-col items-center justify-center ${sizeClass}`}
    >
      <span className="text-[10px] uppercase font-sans tracking-widest text-muted-foreground mb-2">{sponsor.category} Sponsor</span>
      <h3 className={`font-display text-cyan-100 ${textClass}`}>{sponsor.name}</h3>
    </motion.div>
  );

  return (
    <section id="sponsors" className="py-24 bg-background relative z-10">
      <div className="container mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-4xl text-center text-muted-foreground tracking-[0.2em] mb-16"
        >
          POWERED BY INNOVATION
        </motion.h2>

        <div className="max-w-5xl mx-auto space-y-8">
          <div className="flex justify-center">
            {presenting.map((s, i) => renderSponsor(s, i, "w-full max-w-md h-40", "text-3xl text-glow-cyan text-cyan-400"))}
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {gold.map((s, i) => renderSponsor(s, i, "w-full h-32", "text-xl"))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {silver.map((s, i) => renderSponsor(s, i, "w-full h-24", "text-sm"))}
          </div>
        </div>
      </div>
    </section>
  );
}
