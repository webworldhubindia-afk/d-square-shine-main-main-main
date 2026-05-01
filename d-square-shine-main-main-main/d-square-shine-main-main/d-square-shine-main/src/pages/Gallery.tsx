import { useState } from "react";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import heroTruck from "@/assets/hero-truck.jpg";
import heroPacking from "@/assets/hero-packing.jpg";
import heroOffice from "@/assets/hero-office.jpg";
import heroWarehouse from "@/assets/hero-warehouse.jpg";
import serviceHousehold from "@/assets/service-household.jpg";
import serviceOffice from "@/assets/service-office.jpg";
import serviceVehicle from "@/assets/service-vehicle.jpg";
import serviceLocal from "@/assets/service-local.jpg";
import serviceWarehouse from "@/assets/service-warehouse.jpg";
import servicePacking from "@/assets/service-packing.jpg";
import serviceLoading from "@/assets/service-loading.jpg";
import serviceIndustrial from "@/assets/service-industrial.jpg";
import serviceDomestic from "@/assets/service-domestic.jpg";

const images = [
  { src: heroTruck, alt: "Truck transport" },
  { src: heroPacking, alt: "Packing services" },
  { src: heroOffice, alt: "Office relocation" },
  { src: heroWarehouse, alt: "Warehouse storage" },
  { src: serviceHousehold, alt: "Household shifting" },
  { src: serviceOffice, alt: "Office moving" },
  { src: serviceVehicle, alt: "Vehicle transport" },
  { src: serviceLocal, alt: "Local shifting" },
  { src: serviceWarehouse, alt: "Warehousing" },
  { src: servicePacking, alt: "Professional packing" },
  { src: serviceLoading, alt: "Loading & unloading" },
  { src: serviceIndustrial, alt: "Industrial moving" },
  { src: serviceDomestic, alt: "Domestic relocation" },
];

const Gallery = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <Layout>
      <section className="relative py-20 gradient-navy">
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal>
            <span className="text-secondary font-bold text-sm uppercase tracking-widest">Our Work</span>
            <h1 className="font-display text-4xl md:text-5xl font-extrabold text-primary-foreground mt-2">Gallery</h1>
            <p className="mt-4 text-primary-foreground/70 max-w-2xl mx-auto">A glimpse into our professional moving services</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((img, i) => (
              <ScrollReveal key={i} delay={i * 0.05}>
                <button
                  onClick={() => setSelected(i)}
                  className="group relative rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all w-full aspect-square"
                >
                  <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-all flex items-center justify-center">
                    <span className="text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity font-display font-bold text-sm">{img.alt}</span>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-card flex items-center justify-center" aria-label="Close">
              <X />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={images[selected].src}
              alt={images[selected].alt}
              className="max-w-full max-h-[85vh] rounded-2xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default Gallery;
