import { motion } from "framer-motion";

export function TimelineSection() {
  const schedule = [
    { day: "Day 1 (Jan 14)", name: "Opening Ceremony", desc: "The grand inauguration featuring drone shows and laser mapping.", align: "left" },
    { day: "Day 1 (Jan 14)", name: "Robotics Grand Prix", desc: "Autonomous racers navigate the futuristic circuit.", align: "right" },
    { day: "Day 2 (Jan 15)", name: "AI Summit", desc: "Keynotes from global AI leaders and thought pioneers.", align: "left" },
    { day: "Day 2 (Jan 15)", name: "Coding Marathon", desc: "24-hour hackathon solving real-world challenges.", align: "right" },
    { day: "Day 2 (Jan 15)", name: "Aerospace Showcase", desc: "Exhibition of student-built rockets and satellites.", align: "left" },
    { day: "Day 3 (Jan 16)", name: "Sustainability Symposium", desc: "Discussions on green engineering for the 22nd century.", align: "right" },
    { day: "Day 3 (Jan 16)", name: "Award Ceremony", desc: "Honoring the brightest minds of the festival.", align: "left" },
    { day: "Day 3 (Jan 16)", name: "Closing Gala", desc: "A musical and technological spectacle to conclude Techfest.", align: "right" },
  ];

  return (
    <section id="schedule" className="py-24 bg-[#000510] relative">
      <div className="container mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-4xl text-center text-cyan-500 text-glow-cyan mb-20"
        >
          EVENT SCHEDULE
        </motion.h2>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-cyan-900 shadow-[0_0_15px_#00ffff]" />

          {schedule.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: item.align === "left" ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`flex items-center justify-between w-full mb-12 ${item.align === "left" ? "flex-row-reverse" : ""}`}
            >
              <div className="w-5/12" />
              
              <div className="w-6 h-6 rounded-full bg-cyan-500 z-10 border-4 border-[#000510] shadow-[0_0_15px_#00ffff]" />
              
              <div className={`w-5/12 ${item.align === "left" ? "text-right pr-8" : "text-left pl-8"}`}>
                <div className={`inline-block px-3 py-1 mb-3 rounded-sm border border-cyan-500/40 bg-cyan-500/10 font-display text-xs text-cyan-300 uppercase tracking-widest`}>
                  {item.day}
                </div>
                <h4 className="font-display text-xl text-foreground mb-2">{item.name}</h4>
                <p className="font-sans text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
