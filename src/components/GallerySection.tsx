import { useState } from "react";
import { motion } from "framer-motion";
import galleryOG1 from "@/assets/gallery-ongrid-1.jpg";
import galleryOG2 from "@/assets/gallery-ongrid-2.jpg";
import galleryOG3 from "@/assets/gallery-ongrid-3.jpg";
import galleryOFF1 from "@/assets/gallery-offgrid-1.jpg";
import galleryOFF2 from "@/assets/gallery-offgrid-2.jpg";
import galleryOFF3 from "@/assets/gallery-offgrid-3.jpg";

const images = [
  { src: galleryOG1, category: "on-grid", title: "Ground-Mount Solar Farm" },
  { src: galleryOFF1, category: "off-grid", title: "Off-Grid Cabin System" },
  { src: galleryOG2, category: "on-grid", title: "Residential Rooftop" },
  { src: galleryOFF2, category: "off-grid", title: "Standalone Battery System" },
  { src: galleryOG3, category: "on-grid", title: "Commercial Warehouse" },
  { src: galleryOFF3, category: "off-grid", title: "Rural Farm Installation" },
];

const filters = ["all", "on-grid", "off-grid"] as const;

const GallerySection = () => {
  const [filter, setFilter] = useState<string>("all");

  const filtered = filter === "all" ? images : images.filter((img) => img.category === filter);

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">Project Gallery</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Browse our completed solar installations across residential and commercial projects.
          </p>

          <div className="flex justify-center gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === f
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {f === "all" ? "All Projects" : f === "on-grid" ? "On-Grid" : "Off-Grid"}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {filtered.map((img, i) => (
            <motion.div
              key={img.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="break-inside-avoid group relative overflow-hidden rounded-lg"
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div>
                  <p className="font-display font-semibold text-primary-foreground">{img.title}</p>
                  <span className="text-xs text-primary-foreground/70 capitalize">{img.category}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
