import { motion } from "framer-motion";
import { Scan, Brain, Rocket } from "lucide-react";

const steps = [
  {
    icon: Scan,
    title: "Scan",
    subtitle: "Connect market data",
    description: "Input your business idea, target market, and budget. Our AI scans millions of data points across industries, competitors, and market trends.",
    step: "01",
  },
  {
    icon: Brain,
    title: "Synthesize",
    subtitle: "AI builds the model",
    description: "Advanced algorithms generate a complete business model including revenue strategy, marketing plan, competitor analysis, and financial projections.",
    step: "02",
  },
  {
    icon: Rocket,
    title: "Scale",
    subtitle: "Export the roadmap",
    description: "Get an actionable launch roadmap with milestones, KPIs, and next steps. Export as PDF or share with your team and investors.",
    step: "03",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-primary/10 text-primary mb-4">
            How It Works
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-foreground mb-4">
            Validate your business model in 60 seconds
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Three simple steps from raw idea to investor-ready business plan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
              className="relative group"
            >
              <div className="rounded-xl bg-card p-6 lg:p-8 shadow-card hover:shadow-card-hover transition-shadow duration-300 h-full">
                <span className="text-5xl font-extrabold text-muted/80 font-mono-data absolute top-4 right-6">{step.step}</span>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  <step.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-1">{step.title}</h3>
                <p className="text-sm font-medium text-primary mb-3">{step.subtitle}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
