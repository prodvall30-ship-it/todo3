import { motion } from "framer-motion";
import { ArrowRight, Shield, Zap, Clock, Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const ease: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 } as const,
  animate: { opacity: 1, y: 0 } as const,
  transition: { duration: 0.5, delay, ease },
});

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Ambient background */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-primary/8 blur-[150px] pointer-events-none animate-[pulse-glow_6s_ease-in-out_infinite]" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-accent/8 blur-[130px] pointer-events-none animate-[pulse-glow_8s_ease-in-out_infinite_2s]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
        backgroundSize: "60px 60px"
      }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Text content */}
          <div>
            <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              <span className="text-sm text-muted-foreground">All services are fully operational</span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.1)}
              className="text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6 leading-[1.1]"
            >
              Elevate Your{" "}
              <span className="gradient-text glow-text">Discord</span>{" "}
              Experience
            </motion.h1>

            <motion.p
              {...fadeUp(0.2)}
              className="text-lg text-muted-foreground max-w-lg mb-10 leading-relaxed"
            >
              Transform your server into a premium destination with instant boosts,
              unbeatable prices, and 24/7 support.
            </motion.p>

            <motion.div
              {...fadeUp(0.3)}
              className="flex flex-col sm:flex-row items-start gap-4 mb-12"
            >
              <Button
                size="lg"
                className="gradient-primary text-primary-foreground glow-primary text-base px-8 py-6 group"
                onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
              >
                Start Boosting <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-border text-foreground hover:bg-secondary text-base px-8 py-6"
                asChild
              >
                <a href="https://discord.gg/vallboosts" target="_blank" rel="noopener noreferrer">
                  Join Community
                </a>
              </Button>
            </motion.div>

            <motion.div
              {...fadeUp(0.45)}
              className="flex flex-wrap items-center gap-8"
            >
              {[
                { icon: Shield, label: "100% Safe", value: "Secure" },
                { icon: Zap, label: "Delivery", value: "Instant" },
                { icon: Clock, label: "Support", value: "24/7" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <p className="text-lg font-display font-bold text-foreground">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Floating UI Cards */}
          <div className="hidden md:block relative h-[500px]">
            <motion.div
              initial={{ opacity: 0, x: 30, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="absolute top-8 right-0 w-72 glass rounded-2xl p-5 border border-primary/20 animate-[float_4s_ease-in-out_infinite]"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-primary" />
                  <span className="text-sm font-display font-semibold text-foreground">Boost Status</span>
                </div>
                <span className="text-xs gradient-primary text-primary-foreground px-2 py-0.5 rounded-full">Active</span>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Server Level</span>
                  <span className="text-primary font-semibold">Level 3</span>
                </div>
                <div className="w-full h-2 rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    className="h-full gradient-primary rounded-full"
                    initial={{ width: "0%" }}
                    animate={{ width: "78%" }}
                    transition={{ duration: 1.5, delay: 1, ease: "easeOut" }}
                  />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Boosts: 14/14</span>
                  <span>Custom Name: ✓</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -15, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="absolute top-44 left-0 w-60 glass rounded-2xl p-4 border border-accent/20 animate-[float_5s_ease-in-out_infinite]"
            >
              <div className="flex items-center gap-2 mb-3">
                <Check className="w-4 h-4 text-accent" />
                <span className="text-sm font-display font-semibold text-foreground">Token Access</span>
              </div>
              <div className="text-xs text-muted-foreground mb-2">Boost Tokens</div>
              <div className="text-sm text-foreground">Full access provided</div>
              <div className="flex gap-1 mt-3">
                {[1,2,3].map(i => (
                  <div key={i} className="w-2 h-2 rounded-full bg-accent" />
                ))}
                <div className="w-2 h-2 rounded-full bg-muted" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="absolute bottom-12 right-12 w-64 glass rounded-2xl p-4 border border-border animate-[float_4.5s_ease-in-out_infinite]"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-full gradient-primary flex items-center justify-center">
                  <Zap className="w-3 h-3 text-primary-foreground" />
                </div>
                <span className="text-sm font-display font-semibold text-foreground">Live Delivery</span>
              </div>
              <div className="space-y-2">
                {["Server boosted ✓", "Level 3 achieved ✓", "14 boosts applied ✓"].map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.2 + i * 0.2, duration: 0.4, ease: "easeOut" }}
                    className="flex items-center gap-2 text-xs text-muted-foreground"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    {item}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="absolute top-0 left-20 glass rounded-xl px-4 py-3 border border-border"
            >
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <span className="text-sm font-display font-semibold text-foreground">4.9</span>
                <span className="text-xs text-muted-foreground">• 2,847 reviews</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
