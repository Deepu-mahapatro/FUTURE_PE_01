import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Founder, NovaTech",
    quote: "Foundry AI saved us 3 months of market research. The competitor analysis alone was worth 10x the price.",
    rating: 5,
  },
  {
    name: "Marcus Johnson",
    role: "VP Innovation, Apex Corp",
    quote: "We use Foundry for every new product idea. The revenue model suggestions have been eerily accurate.",
    rating: 5,
  },
  {
    name: "Elena Rodriguez",
    role: "Solo Founder",
    quote: "As a solo founder with limited budget, this tool gave me the confidence to pitch investors with data-backed plans.",
    rating: 5,
  },
];

const logos = ["TechCrunch", "Forbes", "Y Combinator", "500 Startups", "Sequoia"];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-primary/10 text-primary mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-foreground mb-4">
            Trusted by 12,000+ founders
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
              className="rounded-xl bg-card p-6 shadow-card"
            >
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-warning text-warning" />
                ))}
              </div>
              <p className="text-sm text-foreground leading-relaxed mb-5">"{t.quote}"</p>
              <div>
                <p className="text-sm font-semibold text-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Social proof logos */}
        <div className="text-center">
          <p className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-6">Featured In</p>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
            {logos.map((logo) => (
              <span key={logo} className="text-lg font-bold text-muted-foreground/40 tracking-tight">{logo}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
