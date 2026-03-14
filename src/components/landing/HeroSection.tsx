import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Store, Clock, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { ease: [0.2, 0.8, 0.2, 1] as [number, number, number, number], duration: 0.5 },
  },
};

const HeroSection = () => {
  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 gradient-hero overflow-hidden">
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--foreground)) 1px, transparent 0)`,
        backgroundSize: '32px 32px',
      }} />

      <div className="container mx-auto px-4 relative">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-3xl mx-auto text-center">
          <motion.div variants={itemVariants} className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase gradient-surface border text-primary">
              <Sparkles className="w-3 h-3" /> AI Website Copy Generator
            </span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-foreground leading-[1.1] text-balance mb-5">
            Professional website copy for{" "}
            <span className="font-display bg-clip-text text-transparent" style={{ backgroundImage: 'var(--gradient-primary)' }}>
              local businesses
            </span>{" "}
            in seconds
          </motion.h1>

          <motion.p variants={itemVariants} className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Generate conversion-ready homepage, services, and CTA copy for salons, cafes, clinics, coaching centers, agencies, and freelancers. Ready to paste into any website builder.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-3 justify-center mb-10">
            <Link to="/generator">
              <Button variant="hero" size="lg" className="text-base px-8 h-12">
                Generate Website Copy <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="hero-outline" size="lg" className="text-base px-8 h-12">
                View Dashboard
              </Button>
            </Link>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-5 justify-center text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5"><Store className="w-4 h-4 text-primary" /> Built for local businesses</span>
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-primary" /> Copy in 60 seconds</span>
            <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-primary" /> Ready to paste</span>
          </motion.div>
        </motion.div>

        {/* Product Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] as [number, number, number, number] }}
          className="mt-14 lg:mt-18 max-w-5xl mx-auto"
        >
          <div className="rounded-xl shadow-elevated overflow-hidden border bg-card">
            <div className="bg-muted/50 h-10 flex items-center gap-2 px-4 border-b">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-destructive/50" />
                <div className="w-3 h-3 rounded-full bg-warning/50" />
                <div className="w-3 h-3 rounded-full bg-success/50" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="bg-background rounded-md px-4 py-1 text-xs text-muted-foreground">copyforge.app/generator</div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x">
              {/* Input side */}
              <div className="p-5 lg:p-6 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Business Details</p>
                <div className="space-y-2">
                  {[
                    { label: "Business Name", value: "Glow Beauty Studio" },
                    { label: "Type", value: "Salon" },
                    { label: "Location", value: "Mumbai, Andheri West" },
                    { label: "Services", value: "Haircut, Hair Color, Facial, Bridal Makeup" },
                  ].map((field) => (
                    <div key={field.label} className="rounded-lg border bg-muted/30 px-3 py-2">
                      <p className="text-[10px] text-muted-foreground mb-0.5">{field.label}</p>
                      <p className="text-sm text-foreground">{field.value}</p>
                    </div>
                  ))}
                </div>
                <div className="pt-1">
                  <div className="gradient-primary rounded-lg py-2 px-4 text-center text-sm font-medium text-primary-foreground">
                    ✨ Generate Website Copy
                  </div>
                </div>
              </div>
              {/* Output side */}
              <div className="p-5 lg:p-6 space-y-3 bg-muted/20">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Generated Copy</p>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-primary mb-1">Homepage Headline</p>
                    <p className="text-sm font-bold text-foreground">Your Beauty, Our Passion — Mumbai's Premier Salon</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-primary mb-1">Subheadline</p>
                    <p className="text-sm text-muted-foreground">Trusted by 5,000+ clients in Andheri West for expert hair, skin & bridal services.</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-primary mb-1">CTA</p>
                    <p className="text-sm text-foreground font-medium">Book Your Appointment Today — Limited Slots Available!</p>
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
