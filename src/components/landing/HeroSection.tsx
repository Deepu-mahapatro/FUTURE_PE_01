import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Store, Clock, CheckCircle, Zap } from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { ease: [0.22, 1, 0.36, 1] as [number, number, number, number], duration: 0.7 },
  },
};

const HeroSection = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-32 overflow-hidden noise-bg">
      {/* Background effects */}
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute inset-0 gradient-mesh" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-primary/[0.03] blur-[120px]" />

      <div className="container mx-auto px-4 lg:px-6 relative z-10">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-4xl mx-auto text-center">
          <motion.div variants={itemVariants} className="flex justify-center mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase border border-primary/15 bg-primary/[0.06] text-primary backdrop-blur-sm">
              <Zap className="w-3.5 h-3.5" /> AI-Powered Copy Generator for Local Businesses
            </span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-[2.75rem] sm:text-5xl lg:text-6xl xl:text-[4rem] font-extrabold text-foreground leading-[1.08] text-balance mb-6">
            Website copy that{" "}
            <span className="font-display italic bg-clip-text text-transparent" style={{ backgroundImage: 'var(--gradient-primary)' }}>
              converts visitors
            </span>{" "}
            into customers
          </motion.h1>

          <motion.p variants={itemVariants} className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Generate professional homepage, services, and CTA copy for salons, cafes, clinics, agencies, and more. Ready to paste into any website — in under 60 seconds.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-3 justify-center mb-14">
            <Link to="/generator">
              <Button variant="hero" size="lg" className="text-base px-8 h-13 shadow-glow hover:shadow-elevated transition-shadow">
                Generate Website Copy <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
            <a href="#how-it-works">
              <Button variant="outline" size="lg" className="text-base px-8 h-13 bg-card/50 backdrop-blur-sm">
                See How It Works
              </Button>
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-6 justify-center text-sm text-muted-foreground">
            {[
              { icon: Store, text: "Built for local businesses" },
              { icon: Clock, text: "Copy in 60 seconds" },
              { icon: CheckCircle, text: "Ready to paste" },
            ].map((item) => (
              <span key={item.text} className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <item.icon className="w-3.5 h-3.5 text-primary" />
                </span>
                {item.text}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Product Preview */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.6, duration: 1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="mt-16 lg:mt-24 max-w-5xl mx-auto"
        >
          <div className="relative">
            {/* Glow behind card */}
            <div className="absolute -inset-4 rounded-2xl bg-gradient-to-r from-primary/10 via-transparent to-primary/10 blur-2xl opacity-60" />
            
            <div className="relative rounded-2xl shadow-elevated overflow-hidden border bg-card">
              <div className="bg-muted/40 h-11 flex items-center gap-2 px-4 border-b">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-destructive/40" />
                  <div className="w-3 h-3 rounded-full bg-warning/40" />
                  <div className="w-3 h-3 rounded-full bg-success/40" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="bg-background/80 rounded-md px-4 py-1 text-xs text-muted-foreground font-medium">copyforge.app/generator</div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Input side */}
                <div className="p-6 lg:p-7 space-y-3 border-b md:border-b-0 md:border-r">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-5 h-5 rounded gradient-primary flex items-center justify-center">
                      <Sparkles className="w-3 h-3 text-primary-foreground" />
                    </div>
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Business Details</p>
                  </div>
                  <div className="space-y-2">
                    {[
                      { label: "Business Name", value: "Glow Beauty Studio" },
                      { label: "Type", value: "Salon" },
                      { label: "Location", value: "Mumbai, Andheri West" },
                      { label: "Services", value: "Haircut, Hair Color, Facial, Bridal Makeup" },
                    ].map((field) => (
                      <div key={field.label} className="rounded-lg border bg-muted/30 px-3.5 py-2.5">
                        <p className="text-[10px] font-medium text-muted-foreground mb-0.5 uppercase tracking-wider">{field.label}</p>
                        <p className="text-sm font-medium text-foreground">{field.value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="pt-1">
                    <div className="gradient-primary rounded-lg py-2.5 px-4 text-center text-sm font-semibold text-primary-foreground shadow-glow">
                      ✨ Generate Website Copy
                    </div>
                  </div>
                </div>
                {/* Output side */}
                <div className="p-6 lg:p-7 space-y-4 bg-gradient-to-br from-primary/[0.02] to-transparent">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-success" /> Generated Copy
                  </p>
                  <div className="space-y-4">
                    <div>
                      <p className="text-[10px] font-bold text-primary mb-1.5 uppercase tracking-wider">Homepage Headline</p>
                      <p className="text-base font-bold text-foreground leading-tight">Your Beauty, Our Passion — Mumbai's Premier Salon</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-primary mb-1.5 uppercase tracking-wider">Subheadline</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">Trusted by 5,000+ clients in Andheri West for expert hair, skin & bridal services.</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-primary mb-1.5 uppercase tracking-wider">Call to Action</p>
                      <p className="text-sm text-foreground font-semibold">Book Your Appointment Today — Limited Slots Available!</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
