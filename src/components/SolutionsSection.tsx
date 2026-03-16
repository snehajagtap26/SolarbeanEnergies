import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Home, Building2, ArrowRight } from "lucide-react";
import residentialImg from "@/assets/residential-solar.jpg";
import commercialImg from "@/assets/commercial-solar.jpg";
import ongridImg from "@/assets/ongrid-system.jpg";
import offgridImg from "@/assets/offgrid-system.jpg";

const solutions = [
  {
    title: "Residential Solutions",
    description: "Reduce your electricity bills and increase property value with our custom home solar installations.",
    icon: Home,
    image: residentialImg,
    features: ["Rooftop Installations", "Battery Storage", "Net Metering", "25-Year Warranty"],
  },
  {
    title: "Commercial Solutions",
    description: "Cut operational costs and meet sustainability goals with scalable commercial solar systems.",
    icon: Building2,
    image: commercialImg,
    features: ["Large-Scale Systems", "EPC Solutions", "Power Purchase Agreements", "O&M Services"],
  },
];

const gridTypes = [
  {
    title: "On-Grid Systems",
    description: "Connected to the utility grid. Export excess energy and earn credits through net metering. Ideal for urban areas with reliable grid access.",
    image: ongridImg,
    benefits: ["Lower upfront cost", "Net metering savings", "No battery needed", "Grid backup"],
  },
  {
    title: "Off-Grid Systems",
    description: "Fully independent power. Battery storage ensures 24/7 electricity even in remote areas without grid access.",
    image: offgridImg,
    benefits: ["Energy independence", "Remote area solution", "No electricity bills", "Battery backup"],
  },
];

const SolutionsSection = () => {
  return (
    <section id="solutions" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">Our Solar Solutions</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Tailored solar energy systems for every need — from homes to large enterprises.
          </p>
        </motion.div>

        {/* Dual-Path Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {solutions.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <Card className="overflow-hidden group hover:shadow-xl transition-shadow duration-300 border-border">
                <div className="h-56 overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <s.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-display">{s.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{s.description}</p>
                  <ul className="grid grid-cols-2 gap-2 mb-4">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-foreground">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a href="#contact">
                    <Button variant="hero" className="w-full">
                      Get Free Consultation <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Grid Types with images */}
        <div className="grid md:grid-cols-2 gap-8">
          {gridTypes.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <Card className="h-full border-border overflow-hidden group hover:shadow-xl transition-shadow duration-300">
                <div className="h-48 overflow-hidden">
                  <img
                    src={g.image}
                    alt={g.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="font-display text-xl">{g.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{g.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {g.benefits.map((b) => (
                      <span key={b} className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                        {b}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
