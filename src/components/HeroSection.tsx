import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";
import heroImg from "@/assets/hero-solar.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={heroImg} alt="Solar panel installation" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-secondary/80" />
      </div>

      <div className="relative container mx-auto px-4 py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-4 py-1.5 mb-6">
            <Zap className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium text-primary-foreground/80">Clean Energy Solutions</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-display font-extrabold text-primary-foreground leading-tight mb-6">
            Power Your Future with{" "}
            <span className="text-accent">Solar Energy</span>
          </h1>

          <p className="text-lg text-primary-foreground/70 mb-8 max-w-lg font-body">
            Expert solar consultation for residential and commercial properties. On-grid & off-grid solutions tailored to your needs.
          </p>

          <div className="flex flex-wrap gap-4">
            <a href="#contact">
              <Button variant="solar" size="lg">
                Get Free Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
            <a href="/calculator">
              <Button variant="heroOutline" size="lg" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                Solar Calculator
              </Button>
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-12">
            {[
              { num: "500+", label: "Installations" },
              { num: "50MW", label: "Capacity" },
              { num: "98%", label: "Satisfaction" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-display font-bold text-accent">{s.num}</div>
                <div className="text-sm text-primary-foreground/60">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
