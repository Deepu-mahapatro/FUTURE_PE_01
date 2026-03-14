import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Sparkles, TrendingUp, Shield } from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { ease: [0.2, 0.8, 0.2, 1] as [number, number, number, number], duration: 0.5 } },
};

const HeroSection = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 gradient-hero overflow-hidden">
      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
        backgroundSize: '64px 64px'
      }} />

      <div className="container mx-auto px-4 relative">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-4xl">
          <motion.div variants={itemVariants} className="flex items-center gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-primary/10 text-primary">
              <Sparkles className="w-3 h-3" /> AI-Powered Platform
            </span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground leading-[1.1] text-balance mb-6">
            Turn intuition into an{" "}
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'var(--gradient-primary)' }}>
              unfair advantage
            </span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-lg lg:text-xl text-muted-foreground max-w-2xl mb-8 leading-relaxed">
            The automated validation engine for your next $10M idea. Get AI-generated business models, competitor analysis, revenue strategies, and launch roadmaps in 60 seconds.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-3 mb-12">
            <Link to="/signup">
              <Button variant="hero" size="lg" className="text-base px-8 h-12">
                Start Free <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
            <Button variant="hero-outline" size="lg" className="text-base px-8 h-12">
              <Play className="w-4 h-4 mr-1" /> Watch Demo
            </Button>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5"><TrendingUp className="w-4 h-4 text-primary" /> 12,000+ ideas validated</span>
            <span className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-primary" /> SOC 2 compliant</span>
            <span className="flex items-center gap-1.5"><Sparkles className="w-4 h-4 text-primary" /> 60-second reports</span>
          </motion.div>
        </motion.div>

        {/* Product Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          className="mt-16 lg:mt-20"
        >
          <div className="relative rounded-xl shadow-elevated overflow-hidden border bg-card" style={{ perspective: '1200px' }}>
            <div className="bg-muted/50 h-10 flex items-center gap-2 px-4 border-b">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-destructive/60" />
                <div className="w-3 h-3 rounded-full bg-warning/60" />
                <div className="w-3 h-3 rounded-full bg-success/60" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="bg-background rounded-md px-4 py-1 text-xs text-muted-foreground">foundry-ai.app/dashboard</div>
              </div>
            </div>
            <div className="p-6 lg:p-8 min-h-[300px] lg:min-h-[400px]">
              {/* Mock Dashboard */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {[
                  { label: "Projects Validated", value: "47", change: "+12%" },
                  { label: "Avg. Confidence", value: "84", change: "+5%" },
                  { label: "Revenue Models", value: "132", change: "+23%" },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-lg border bg-card p-4 shadow-card">
                    <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
                    <div className="flex items-end gap-2">
                      <span className="text-2xl font-bold font-mono-data text-foreground">{stat.value}</span>
                      <span className="text-xs font-medium text-success mb-1">{stat.change}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {["AI SaaS for Healthcare", "Eco-Friendly Packaging"].map((name) => (
                  <div key={name} className="rounded-lg border bg-card p-4 shadow-card">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-semibold text-sm text-foreground">{name}</span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-bold bg-success/10 text-success">High Potential</span>
                    </div>
                    <div className="flex gap-4 text-xs text-muted-foreground">
                      <span>Confidence: <span className="font-mono-data font-semibold text-foreground">87</span></span>
                      <span>TAM: <span className="font-mono-data font-semibold text-foreground">$2.4B</span></span>
                    </div>
                    <div className="mt-3 h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full gradient-primary rounded-full" style={{ width: '87%' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
