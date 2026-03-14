import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Freelance Web Designer",
    quote: "I used to spend hours writing copy for client websites. CopyForge generates better copy in 60 seconds. My clients love the results.",
    rating: 5,
  },
  {
    name: "Rahul Mehta",
    role: "Digital Agency Owner",
    quote: "We handle 20+ local business websites a month. CopyForge cut our content creation time by 80%. The tone adaptation is spot on.",
    rating: 5,
  },
  {
    name: "Sarah Williams",
    role: "Salon Owner, London",
    quote: "I needed professional website copy but couldn't afford a copywriter. CopyForge gave me exactly what I needed — it sounds like me, but better!",
    rating: 5,
  },
];

const clientTypes = ["Salons", "Cafes", "Clinics", "Agencies", "Coaches", "Freelancers"];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase gradient-surface border text-primary mb-4">
            Reviews
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-foreground mb-4">
            Loved by freelancers, agencies & local businesses
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4, ease: [0.2, 0.8, 0.2, 1] as [number, number, number, number] }}
              className="rounded-xl bg-card p-6 shadow-card border"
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

        <div className="text-center">
          <p className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-6">Generating copy for</p>
          <div className="flex flex-wrap items-center justify-center gap-4 lg:gap-6">
            {clientTypes.map((type) => (
              <span key={type} className="px-4 py-2 rounded-full border bg-card text-sm font-medium text-muted-foreground">{type}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
