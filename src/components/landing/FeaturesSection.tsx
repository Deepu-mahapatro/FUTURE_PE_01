import { motion } from "framer-motion";
import { Brain, Target, Users, Map, DollarSign, FileText } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Business Analysis",
    description: "Deep-learning algorithms analyze your idea against market data, identifying strengths, weaknesses, and untapped opportunities.",
  },
  {
    icon: Target,
    title: "Market Validation",
    description: "Validate product-market fit with real data. Get TAM, SAM, SOM estimates and demand signals from your target market.",
  },
  {
    icon: Users,
    title: "Competitor Research",
    description: "Automated competitive landscape mapping. Understand positioning, pricing gaps, and differentiation opportunities.",
  },
  {
    icon: Map,
    title: "Startup Roadmap Generator",
    description: "AI-generated launch roadmap with quarterly milestones, resource allocation, and key performance indicators.",
  },
  {
    icon: DollarSign,
    title: "Revenue Model Suggestions",
    description: "Data-driven revenue model recommendations with projected ARR, unit economics, and break-even analysis.",
  },
  {
    icon: FileText,
    title: "Exportable Reports",
    description: "Professional PDF reports ready for investors, stakeholders, and board presentations. One-click export.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 lg:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-primary/10 text-primary mb-4">
            Features
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-foreground mb-4">
            Everything you need to validate and launch
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A complete toolkit for founders who treat business building like engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
              className="group"
            >
              <div className="rounded-xl bg-card p-6 shadow-card hover:shadow-card-hover transition-all duration-300 h-full border border-transparent hover:border-primary/10">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-base font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
