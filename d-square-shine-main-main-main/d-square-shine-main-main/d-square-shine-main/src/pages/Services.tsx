import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";
import { CheckCircle } from "lucide-react";

import serviceHousehold from "@/assets/service-household.jpg";
import serviceOffice from "@/assets/service-office.jpg";
import serviceLocal from "@/assets/service-local.jpg";
import serviceDomestic from "@/assets/service-domestic.jpg";
import servicePacking from "@/assets/service-packing.jpg";
import serviceLoading from "@/assets/service-loading.jpg";
import serviceVehicle from "@/assets/service-vehicle.jpg";
import serviceWarehouse from "@/assets/service-warehouse.jpg";
import serviceIndustrial from "@/assets/service-industrial.jpg";

const allServices = [
  {
    title: "Household Shifting",
    img: serviceHousehold,
    desc: "We provide end-to-end household shifting services, ensuring your home items are packed, loaded, transported, and delivered with utmost care.",
    points: ["Careful packing of fragile items", "Furniture disassembly & reassembly", "Door-to-door service", "Insurance coverage available"],
  },
  {
    title: "Office Relocation",
    img: serviceOffice,
    desc: "Our office relocation service is designed to minimize downtime and ensure a seamless transition to your new workspace.",
    points: ["IT equipment handling", "Workstation setup", "Weekend & off-hours moves", "Project management"],
  },
  {
    title: "Local Shifting",
    img: serviceLocal,
    desc: "Quick and efficient local moves within the city, perfect for small to medium relocations.",
    points: ["Same-day service available", "Flexible scheduling", "Affordable city rates", "Mini trucks & tempos"],
  },
  {
    title: "Domestic Relocation",
    img: serviceDomestic,
    desc: "Interstate and long-distance relocation services across India with GPS-tracked vehicles.",
    points: ["Pan-India network", "GPS tracking", "Dedicated fleet", "Timely delivery guarantee"],
  },
  {
    title: "Packing Services",
    img: servicePacking,
    desc: "Professional packing using high-quality materials to ensure maximum protection for your belongings.",
    points: ["Multi-layer packing", "Specialized crating", "Labeling & inventory", "Eco-friendly materials"],
  },
  {
    title: "Loading & Unloading",
    img: serviceLoading,
    desc: "Our trained workforce handles all loading and unloading with specialized equipment.",
    points: ["Heavy item handling", "Hydraulic lifts", "Padded protection", "Experienced crew"],
  },
  {
    title: "Vehicle Transport",
    img: serviceVehicle,
    desc: "Safe and secure car and bike transportation across India using enclosed carriers.",
    points: ["Enclosed car carriers", "Bike transport", "Door-to-door delivery", "Zero damage policy"],
  },
  {
    title: "Warehousing",
    img: serviceWarehouse,
    desc: "Secure, climate-controlled warehousing facilities for short-term and long-term storage.",
    points: ["24/7 security & CCTV", "Climate controlled", "Flexible rental terms", "Pest-free environment"],
  },
  {
    title: "Industrial Moving",
    img: serviceIndustrial,
    desc: "Specialized equipment and machinery relocation for factories and industrial units.",
    points: ["Heavy machinery handling", "Cranes & forklifts", "Dismantling & installation", "Safety compliance"],
  },
];

const Services = () => (
  <Layout>
    <section className="relative py-20 gradient-navy">
      <div className="container mx-auto px-4 text-center relative z-10">
        <ScrollReveal>
          <span className="text-secondary font-bold text-sm uppercase tracking-widest">What We Do</span>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold text-primary-foreground mt-2">Our Services</h1>
          <p className="mt-4 text-primary-foreground/70 max-w-2xl mx-auto">Comprehensive relocation solutions for every need</p>
        </ScrollReveal>
      </div>
    </section>

    <section className="py-20">
      <div className="container mx-auto px-4 space-y-20">
        {allServices.map((s, i) => (
          <ScrollReveal key={s.title}>
            <div className={`grid md:grid-cols-2 gap-10 items-center ${i % 2 !== 0 ? "md:direction-rtl" : ""}`}>
              <div className={i % 2 !== 0 ? "md:order-2" : ""}>
                <img src={s.img} alt={s.title} className="rounded-2xl shadow-card-hover w-full h-72 object-cover" loading="lazy" width={800} height={600} />
              </div>
              <div className={i % 2 !== 0 ? "md:order-1" : ""}>
                <h3 className="font-display text-2xl md:text-3xl font-extrabold text-foreground">{s.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{s.desc}</p>
                <ul className="mt-4 space-y-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-foreground">
                      <CheckCircle size={18} className="text-secondary flex-shrink-0" />
                      <span className="text-sm">{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  </Layout>
);

export default Services;
