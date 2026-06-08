import { useRef, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { motion } from "framer-motion";
import * as THREE from "three";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { webGLSupported } from "@/lib/webgl";

function ParticleVortex() {
  const points = useRef<THREE.Points>(null);
  
  const particles = Array.from({ length: 2000 }).map(() => {
    const radius = 2 + Math.random() * 8;
    const angle = Math.random() * Math.PI * 2;
    const y = (Math.random() - 0.5) * 10;
    return new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
  });

  const geometry = new THREE.BufferGeometry().setFromPoints(particles);

  useFrame(() => {
    if (points.current) {
      points.current.rotation.y += 0.005;
      const positions = points.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < 2000; i++) {
        const x = positions[i * 3];
        const z = positions[i * 3 + 2];
        const r = Math.sqrt(x * x + z * z);
        const theta = Math.atan2(z, x) + 0.01;
        const newR = Math.max(0.1, r - 0.01);
        positions[i * 3] = Math.cos(theta) * newR;
        positions[i * 3 + 2] = Math.sin(theta) * newR;
        if (newR <= 0.1) {
          const resetR = 10;
          const resetTheta = Math.random() * Math.PI * 2;
          positions[i * 3] = Math.cos(resetTheta) * resetR;
          positions[i * 3 + 2] = Math.sin(resetTheta) * resetR;
          positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
        }
      }
      points.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial color="#7c3aed" size={0.1} transparent opacity={0.6} blending={THREE.AdditiveBlending} />
    </points>
  );
}

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  institution: z.string().min(2, "Institution is required"),
  category: z.string().min(1, "Please select a category"),
});

export function RegisterSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      institution: "",
      category: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    setIsSubmitted(true);
  }

  return (
    <section id="register" className="relative min-h-screen w-full flex items-center justify-center bg-black overflow-hidden border-t border-violet-500/30">
      <div className="absolute inset-0 z-0">
        {webGLSupported ? (
          <Suspense fallback={null}>
            <Canvas camera={{ position: [0, 5, 15] }}>
              <ambientLight intensity={0.2} />
              <ParticleVortex />
            </Canvas>
          </Suspense>
        ) : (
          <div className="absolute inset-0" style={{background: 'radial-gradient(ellipse at center, #1a0033 0%, #000000 70%)'}} />
        )}
      </div>

      <div className="relative z-10 w-full max-w-md mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass border border-violet-500/30 p-8 rounded-sm backdrop-blur-xl"
        >
          {isSubmitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <h3 className="font-display text-2xl text-violet-400 text-glow-violet mb-4">REGISTERED</h3>
              <p className="font-sans text-muted-foreground tracking-widest uppercase">SEE YOU IN JANUARY, PIONEER.</p>
            </motion.div>
          ) : (
            <>
              <div className="text-center mb-8">
                <h2 className="font-display text-3xl text-violet-400 text-glow-violet mb-2">LAUNCH YOUR JOURNEY</h2>
                <p className="font-sans text-muted-foreground uppercase tracking-widest text-sm">Register for Techfest 2026</p>
              </div>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-sans uppercase text-xs tracking-widest text-muted-foreground">Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter your name" {...field} className="bg-black/50 border-violet-500/30 focus-visible:ring-violet-500 rounded-none font-sans text-white" />
                        </FormControl>
                        <FormMessage className="text-xs" />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-sans uppercase text-xs tracking-widest text-muted-foreground">Email</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter your email" type="email" {...field} className="bg-black/50 border-violet-500/30 focus-visible:ring-violet-500 rounded-none font-sans text-white" />
                        </FormControl>
                        <FormMessage className="text-xs" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="institution"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-sans uppercase text-xs tracking-widest text-muted-foreground">Institution</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter your college/company" {...field} className="bg-black/50 border-violet-500/30 focus-visible:ring-violet-500 rounded-none font-sans text-white" />
                        </FormControl>
                        <FormMessage className="text-xs" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-sans uppercase text-xs tracking-widest text-muted-foreground">Interest Category</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-black/50 border-violet-500/30 focus:ring-violet-500 rounded-none font-sans text-white">
                              <SelectValue placeholder="Select a category" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="bg-[#000510] border-violet-500/30 rounded-none">
                            <SelectItem value="competitions" className="font-sans">Competitions</SelectItem>
                            <SelectItem value="exhibitions" className="font-sans">Exhibitions</SelectItem>
                            <SelectItem value="workshops" className="font-sans">Workshops</SelectItem>
                            <SelectItem value="lectures" className="font-sans">Guest Lectures</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage className="text-xs" />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full h-12 font-display uppercase tracking-widest bg-violet-600 hover:bg-violet-500 text-white rounded-none border-glow-violet mt-4" data-testid="btn-submit-register">
                    REGISTER NOW
                  </Button>
                </form>
              </Form>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
