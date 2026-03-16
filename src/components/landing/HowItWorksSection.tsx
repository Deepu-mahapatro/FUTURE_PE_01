import { motion } from "framer-motion";
import { FormInput, Sparkles, FileCheck, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: FormInput,
    title: "Enter Business Details",
    subtitle: "Tell us about your business",
    description: "Fill in your business name, type, location, services, and unique selling points. Our smart form adapts tone based on your business category.",
    step: "01",
    color: "from-primary/10 to-primary/5",
  },
  {
    icon: Sparkles,
    title: "AI Generates Copy",
    subtitle: "Professional copywriting in seconds",
    description: "Our engine creates conversion-focused website copy — homepage headlines, service descriptions, CTAs, and trust elements tailored to your business.",
    step: "02",
    color: "from-primary/10 to-primary/5",
  },
  {
    icon: FileCheck,
    title: "Copy, Edit & Export",
    subtitle: "Ready for your website",
    description: "Review generated sections, copy individual blocks, and export the final content as markdown — ready for any website builder or CMS.",
    step: "03",
    color: "from-primary/10 to-primary/5",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-card relative overflow-hidden">
      <div className="absolute inset-0 gradient-mesh opacity-50" />
      <div className="container mx-auto px-4 lg:px-6 relative z-10">
        <div className="text-center mb-16 lg:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-primary/15 bg-primary/[0.06] text-primary mb-5"
          >
            How It Works
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="text-3xl lg:text-[2.75rem] font-extrabold text-foreground mb-5 leading-tight"
          >
            From business details to website copy<br className="hidden sm:block" /> in 3 simple steps
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground max-w-lg mx-auto text-lg"
          >
            No copywriting experience needed. Describe your business and let AI handle the rest.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              className="relative group"
            >
              <div className="rounded-2xl bg-background p-7 lg:p-8 shadow-card hover:shadow-elevated transition-all duration-500 h-full border group-hover:border-primary/15">
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <step.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-5xl font-extrabold text-muted/40 font-mono-data select-none">{step.step}</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-1.5">{step.title}</h3>
                <p className="text-sm font-semibold text-primary mb-3">{step.subtitle}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden md:flex absolute top-1/2 -right-4 w-8 items-center justify-center text-primary/25">
                  <ArrowRight className="w-5 h-5" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
