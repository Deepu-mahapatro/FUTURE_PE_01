import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Starter",
    price: "$0",
    period: "forever",
    description: "Try CopyForge with your first business.",
    features: ["3 copy projects", "Homepage copy generation", "1 CTA section", "Basic tone adaptation", "Copy to clipboard"],
    cta: "Start Free",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$19",
    period: "/month",
    description: "For freelancers & agencies managing clients.",
    features: ["Unlimited projects", "Full website copy (all sections)", "Tone customization", "Services page generation", "Markdown & document export", "Priority AI generation"],
    cta: "Start Pro Trial",
    highlighted: true,
  },
  {
    name: "Agency",
    price: "$49",
    period: "/month",
    description: "For web agencies with multiple clients.",
    features: ["Everything in Pro", "Team collaboration", "White-label export", "Client management", "Bulk generation", "API access"],
    cta: "Contact Sales",
    highlighted: false,
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-24 lg:py-32 bg-card relative overflow-hidden">
      <div className="absolute inset-0 gradient-mesh opacity-40" />
      <div className="container mx-auto px-4 lg:px-6 relative z-10">
        <div className="text-center mb-16 lg:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-primary/15 bg-primary/[0.06] text-primary mb-5"
          >
            Pricing
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="text-3xl lg:text-[2.75rem] font-extrabold text-foreground mb-5 leading-tight"
          >
            Simple, transparent pricing
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground max-w-lg mx-auto text-lg"
          >
            Start free. Upgrade when you need more projects and export options.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              className={`rounded-2xl p-7 lg:p-8 border transition-all duration-300 ${
                plan.highlighted
                  ? "bg-background shadow-elevated ring-2 ring-primary/20 relative scale-[1.02]"
                  : "bg-background shadow-card hover:shadow-card-hover"
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[11px] uppercase tracking-wider font-bold gradient-primary text-primary-foreground flex items-center gap-1.5 shadow-glow">
                  <Sparkles className="w-3 h-3" /> Most Popular
                </span>
              )}
              <h3 className="text-lg font-bold text-foreground">{plan.name}</h3>
              <div className="mt-4 mb-2">
                <span className="text-4xl font-extrabold font-mono-data text-foreground">{plan.price}</span>
                <span className="text-sm text-muted-foreground ml-1.5">{plan.period}</span>
              </div>
              <p className="text-sm text-muted-foreground mb-7">{plan.description}</p>
              <Link to="/generator">
                <Button variant={plan.highlighted ? "hero" : "outline"} className={`w-full mb-7 ${plan.highlighted ? "shadow-glow" : ""}`}>
                  {plan.cta}
                </Button>
              </Link>
              <ul className="space-y-3.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-foreground">
                    <span className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-primary" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
