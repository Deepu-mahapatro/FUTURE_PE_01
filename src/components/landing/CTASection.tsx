import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const CTASection = () => {
  return (
    <section className="py-24 lg:py-32 bg-card relative overflow-hidden">
      <div className="absolute inset-0 gradient-mesh" />
      <div className="container mx-auto px-4 lg:px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="max-w-2xl mx-auto"
        >
          <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-8 shadow-glow">
            <Sparkles className="w-7 h-7 text-primary-foreground" />
          </div>
          <h2 className="text-3xl lg:text-[2.75rem] font-extrabold text-foreground mb-5 leading-tight text-balance">
            Stop struggling with website copy. Start generating it.
          </h2>
          <p className="text-muted-foreground mb-10 text-lg leading-relaxed">
            Join freelancers and agencies creating professional website copy for local businesses — in seconds, not hours.
          </p>
          <Link to="/generator">
            <Button variant="hero" size="lg" className="text-base px-10 h-13 shadow-glow hover:shadow-elevated transition-shadow">
              Generate Website Copy Free <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
          <p className="text-xs text-muted-foreground mt-5">No credit card required · 3 free projects included</p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
