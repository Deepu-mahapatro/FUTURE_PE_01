import { motion } from "framer-motion";
import { FormInput, Sparkles, FileCheck } from "lucide-react";

const steps = [
  {
    icon: FormInput,
    title: "Enter Business Details",
    subtitle: "Tell us about your business",
    description: "Fill in your business name, type, location, services, target customers, and unique selling points. Our smart form adapts to your business category.",
    step: "01",
  },
  {
    icon: Sparkles,
    title: "AI Generates Copy",
    subtitle: "Professional copywriting in seconds",
    description: "Our AI analyzes your inputs and generates conversion-focused website copy — including homepage headlines, service descriptions, CTAs, and trust elements.",
    step: "02",
  },
  {
    icon: FileCheck,
    title: "Copy, Edit & Export",
    subtitle: "Ready for your website",
    description: "Review the generated sections, edit any part, regenerate specific blocks, and export the final copy as structured content ready for any website builder.",
    step: "03",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase gradient-surface border text-primary mb-4">
            How It Works
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-foreground mb-4">
            From business details to website copy in 3 steps
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            No copywriting experience needed. Just describe your business and let AI do the heavy lifting.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] as [number, number, number, number] }}
              className="relative group"
            >
              <div className="rounded-xl bg-card p-6 lg:p-8 shadow-card hover:shadow-card-hover transition-shadow duration-300 h-full border">
                <span className="text-5xl font-extrabold text-muted/60 font-mono-data absolute top-4 right-6">{step.step}</span>
                <div className="w-12 h-12 rounded-xl gradient-surface flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                  <step.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-1">{step.title}</h3>
                <p className="text-sm font-medium text-primary mb-3">{step.subtitle}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 text-center text-muted-foreground/30 text-2xl">→</div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
