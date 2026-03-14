import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-extrabold text-foreground mb-4 text-balance">
            Stop struggling with website copy. Start generating it.
          </h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Join freelancers and agencies creating professional website copy for local businesses in seconds.
          </p>
          <Link to="/generator">
            <Button variant="hero" size="lg" className="text-base px-10 h-12">
              Generate Website Copy Free <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
          <p className="text-xs text-muted-foreground mt-4">No credit card required. 3 free projects included.</p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
