import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";
import { Target, Eye, Heart, Award, Users, Shield, CheckCircle } from "lucide-react";
import heroPacking from "@/assets/hero-packing.jpg";
import heroWarehouse from "@/assets/hero-warehouse.jpg";

const values = [
  { icon: Shield, title: "Integrity", desc: "Honest and transparent dealings with every customer." },
  { icon: Heart, title: "Customer First", desc: "Your satisfaction is our top priority." },
  { icon: Award, title: "Excellence", desc: "Striving for the highest quality in every service." },
  { icon: Users, title: "Teamwork", desc: "A collaborative approach to deliver the best results." },
];

const About = () => (
  <Layout>
    {/* Hero */}
    <section className="relative py-20 gradient-navy overflow-hidden">
      <div className="container mx-auto px-4 text-center relative z-10">
        <ScrollReveal>
          <span className="text-secondary font-bold text-sm uppercase tracking-widest">About Us</span>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold text-primary-foreground mt-2">Our Story</h1>
          <p className="mt-4 text-primary-foreground/70 max-w-2xl mx-auto">Trusted by thousands of families and businesses across India</p>
        </ScrollReveal>
      </div>
    </section>

    {/* Introduction */}
    <section className="py-20">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <ScrollReveal>
          <img src={heroPacking} alt="Our team at work" className="rounded-2xl shadow-card-hover w-full h-80 object-cover" loading="lazy" />
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <span className="text-secondary font-bold text-sm uppercase tracking-widest">Company Introduction</span>
          <h2 className="font-display text-3xl font-extrabold mt-2 text-foreground">D Square Packers and Movers</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            D Square Packers and Movers is a leading relocation company based in Coimbatore, Tamil Nadu. Founded by <strong>Durga Devi</strong>, we have grown to become one of the most trusted names in the Indian logistics and moving industry.
          </p>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            With a team of experienced professionals and a fleet of modern vehicles, we offer comprehensive relocation services including household shifting, office relocation, vehicle transport, warehousing, and more. Our commitment to safety, reliability, and affordability has earned us the trust of thousands of satisfied customers.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <div className="px-4 py-2 rounded-lg bg-muted"><strong>GSTIN:</strong> 33CGEPMN4948M2ZX</div>
            <div className="px-4 py-2 rounded-lg bg-muted"><strong>Udyam:</strong> UDYAM-TN-02-0449667</div>
          </div>
        </ScrollReveal>
      </div>
    </section>

    {/* Mission & Vision */}
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8">
        <ScrollReveal>
          <div className="bg-card rounded-2xl p-8 shadow-card h-full">
            <div className="w-14 h-14 rounded-2xl gradient-orange flex items-center justify-center shadow-glow mb-4">
              <Target size={28} className="text-primary-foreground" />
            </div>
            <h3 className="font-display text-2xl font-extrabold text-foreground">Our Mission</h3>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              To provide world-class relocation services that are safe, timely, and affordable. We aim to make every move a smooth and stress-free experience for our customers, setting new benchmarks in the Indian moving industry.
            </p>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <div className="bg-card rounded-2xl p-8 shadow-card h-full">
            <div className="w-14 h-14 rounded-2xl gradient-navy flex items-center justify-center mb-4">
              <Eye size={28} className="text-primary-foreground" />
            </div>
            <h3 className="font-display text-2xl font-extrabold text-foreground">Our Vision</h3>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              To be the most trusted and preferred packers and movers brand in India, known for our professionalism, innovation, and unwavering commitment to customer satisfaction. We envision expanding our services nationwide while maintaining the highest standards of quality.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>

    {/* Core Values */}
    <section className="py-20">
      <div className="container mx-auto px-4">
        <SectionHeading subtitle="What Drives Us" title="Our Core Values" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <ScrollReveal key={v.title} delay={i * 0.1}>
              <div className="text-center p-6 rounded-2xl bg-card shadow-card hover:shadow-card-hover transition-all hover:-translate-y-1">
                <div className="w-14 h-14 mx-auto rounded-2xl gradient-orange flex items-center justify-center shadow-glow mb-4">
                  <v.icon size={24} className="text-primary-foreground" />
                </div>
                <h3 className="font-display font-bold text-lg text-foreground">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Quality Assurance */}
    <section className="py-20 gradient-navy">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <ScrollReveal>
          <span className="text-secondary font-bold text-sm uppercase tracking-widest">Quality</span>
          <h2 className="font-display text-3xl font-extrabold mt-2 text-primary-foreground">Quality Assurance</h2>
          <p className="mt-4 text-primary-foreground/70 leading-relaxed">
            We maintain the highest standards of quality across all our services. From packing materials to transportation, every aspect is carefully monitored.
          </p>
          <ul className="mt-6 space-y-3">
            {["Premium quality packing materials", "GPS-tracked fleet of vehicles", "Trained and verified staff", "Insurance coverage for goods", "24/7 customer support", "Regular quality audits"].map((item) => (
              <li key={item} className="flex items-center gap-3 text-primary-foreground/80">
                <CheckCircle size={18} className="text-secondary flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <img src={heroWarehouse} alt="Quality assurance" className="rounded-2xl shadow-card-hover w-full h-80 object-cover" loading="lazy" />
        </ScrollReveal>
      </div>
    </section>
  </Layout>
);

export default About;
