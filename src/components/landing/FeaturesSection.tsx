import { motion } from "framer-motion";
import { Type, Layout, Megaphone, Target, PenTool, Globe } from "lucide-react";

const features = [
  {
    icon: Type,
    title: "Homepage Copy Generation",
    description: "AI-crafted headlines, subheadlines, and intro paragraphs that communicate your value proposition instantly to visitors.",
  },
  {
    icon: Layout,
    title: "Services Section Builder",
    description: "Structured service descriptions with titles, benefits, and persuasive language tailored to your specific business category.",
  },
  {
    icon: Megaphone,
    title: "CTA Generation",
    description: "Compelling call-to-action sections with urgency, location-based language, and trust-building messaging that drive conversions.",
  },
  {
    icon: Target,
    title: "Tone Adaptation",
    description: "Automatically adapts writing style — friendly for salons & cafes, professional for clinics & agencies, confident for local businesses.",
  },
  {
    icon: PenTool,
    title: "Trust Content Builder",
    description: "Generates credibility signals including experience highlights, certifications, testimonials prompts, and social proof sections.",
  },
  {
    icon: Globe,
    title: "Multi-Client Dashboard",
    description: "Manage copy projects for multiple business clients. Save, edit, regenerate sections, and export ready-to-use content.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 lg:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase gradient-surface border text-primary mb-4">
            Features
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-foreground mb-4">
            Built specifically for local business websites
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Not another generic AI writer. CopyForge understands salons, cafes, clinics, and local services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4, ease: [0.2, 0.8, 0.2, 1] as [number, number, number, number] }}
              className="group"
            >
              <div className="rounded-xl bg-card p-6 shadow-card hover:shadow-card-hover transition-all duration-300 h-full border border-transparent hover:border-primary/10">
                <div className="w-10 h-10 rounded-xl gradient-surface flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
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
