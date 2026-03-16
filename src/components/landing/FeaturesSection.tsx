import { motion } from "framer-motion";
import { Type, Layout, Megaphone, Target, PenTool, Globe } from "lucide-react";

const features = [
  {
    icon: Type,
    title: "Homepage Copy Generation",
    description: "AI-crafted headlines, subheadlines, and intro paragraphs that communicate your value proposition to visitors instantly.",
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
    description: "Manage copy projects for multiple business clients. Save, edit, regenerate, and export ready-to-use website content.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 lg:py-32 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/[0.03] blur-[100px]" />
      <div className="container mx-auto px-4 lg:px-6 relative z-10">
        <div className="text-center mb-16 lg:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-primary/15 bg-primary/[0.06] text-primary mb-5"
          >
            Features
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="text-3xl lg:text-[2.75rem] font-extrabold text-foreground mb-5 leading-tight"
          >
            Built specifically for<br className="hidden sm:block" /> local business websites
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground max-w-lg mx-auto text-lg"
          >
            Not another generic AI writer. CopyForge understands salons, cafes, clinics, and local services.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              className="group"
            >
              <div className="rounded-2xl bg-card p-7 shadow-card hover:shadow-elevated transition-all duration-500 h-full border border-transparent hover:border-primary/10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-5.5 h-5.5 text-primary" />
                </div>
                <h3 className="text-base font-bold text-foreground mb-2.5">{feature.title}</h3>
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
