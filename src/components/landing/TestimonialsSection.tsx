import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Freelance Web Designer",
    quote: "I used to spend hours writing copy for client websites. CopyForge generates better copy in 60 seconds. My clients love the results.",
    rating: 5,
    avatar: "PS",
  },
  {
    name: "Rahul Mehta",
    role: "Digital Agency Owner",
    quote: "We handle 20+ local business websites a month. CopyForge cut our content creation time by 80%. The tone adaptation is incredible.",
    rating: 5,
    avatar: "RM",
  },
  {
    name: "Sarah Williams",
    role: "Salon Owner, London",
    quote: "I needed professional website copy but couldn't afford a copywriter. CopyForge gave me exactly what I needed — it sounds like me, but better!",
    rating: 5,
    avatar: "SW",
  },
];

const clientTypes = ["Salons", "Cafes", "Clinics", "Agencies", "Coaches", "Freelancers", "Restaurants", "Gyms"];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-background relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-primary/[0.03] blur-[100px]" />
      <div className="container mx-auto px-4 lg:px-6 relative z-10">
        <div className="text-center mb-16 lg:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-primary/15 bg-primary/[0.06] text-primary mb-5"
          >
            Reviews
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="text-3xl lg:text-[2.75rem] font-extrabold text-foreground mb-5 leading-tight"
          >
            Loved by freelancers, agencies<br className="hidden sm:block" /> & local businesses
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              className="group"
            >
              <div className="rounded-2xl bg-card p-7 shadow-card hover:shadow-elevated transition-all duration-500 border h-full relative">
                <Quote className="w-8 h-8 text-primary/10 absolute top-6 right-6" />
                <div className="flex gap-0.5 mb-5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-warning text-warning" />
                  ))}
                </div>
                <p className="text-sm text-foreground leading-relaxed mb-6">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-xs font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-xs uppercase tracking-widest font-semibold text-muted-foreground mb-6">Generating copy for</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {clientTypes.map((type) => (
              <span key={type} className="px-5 py-2 rounded-full border bg-card text-sm font-medium text-muted-foreground hover:border-primary/20 hover:text-foreground transition-colors">
                {type}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
