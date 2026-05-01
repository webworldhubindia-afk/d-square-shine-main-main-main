import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Home, Building2, Truck, MapPin, Warehouse, Package, Shield, Clock, IndianRupee, Users, Star, ChevronLeft, ChevronRight, Quote, ArrowRight, Phone, MessageCircle } from "lucide-react";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";
import LoadingScreen from "@/components/LoadingScreen";

import heroTruck from "@/assets/hero-truck.jpg";
import heroPacking from "@/assets/hero-packing.jpg";
import heroOffice from "@/assets/hero-office.jpg";
import heroWarehouse from "@/assets/hero-warehouse.jpg";
import heroBanner from "@/assets/hero-banner.jpeg";
import heroPremium from "@/assets/WhatsApp Image 2026-03-26 at 7.52.29 PM.jpeg";
import heroFeatured from "@/assets/Gemini_Generated_Image_oa9p3ooa9p3ooa9p.png";
import serviceHousehold from "@/assets/service-household.jpg";
import serviceOffice from "@/assets/service-office.jpg";
import serviceVehicle from "@/assets/service-vehicle.jpg";
import serviceLocal from "@/assets/service-local.jpg";
import serviceWarehouse from "@/assets/service-warehouse.jpg";
import servicePacking from "@/assets/service-packing.jpg";

const slides = [
  { img: heroTruck, title: "D Square Packers and Movers", sub: "Safe • Reliable • Affordable" },
  { img: heroPacking, title: "Expert Packing Services", sub: "Your belongings, handled with care" },
  { img: heroOffice, title: "Office Relocation Experts", sub: "Minimal downtime, maximum efficiency" },
  { img: heroWarehouse, title: "Secure Warehousing", sub: "Safe storage for your valuables" },
];

const services = [
  { icon: Home, title: "Household Shifting", img: serviceHousehold, desc: "Complete home relocation with careful handling of your precious belongings." },
  { icon: Building2, title: "Office Relocation", img: serviceOffice, desc: "Seamless office moves with minimal business disruption." },
  { icon: Truck, title: "Vehicle Transport", img: serviceVehicle, desc: "Safe transportation of cars, bikes, and other vehicles." },
  { icon: MapPin, title: "Local Shifting", img: serviceLocal, desc: "Quick and efficient local moves within the city." },
  { icon: Warehouse, title: "Warehousing", img: serviceWarehouse, desc: "Secure storage solutions for short and long term needs." },
  { icon: Package, title: "Packing Services", img: servicePacking, desc: "Professional packing using high-quality materials." },
];

const whyChoose = [
  { icon: Users, title: "Experienced Staff", desc: "Our trained professionals ensure safe handling of all items." },
  { icon: Shield, title: "Safe Packing", desc: "Premium packing materials to protect your valuables." },
  { icon: Clock, title: "On-Time Delivery", desc: "We respect your time with punctual pickup and delivery." },
  { icon: IndianRupee, title: "Affordable Pricing", desc: "Competitive rates without compromising on quality." },
];

const testimonials = [
  { name: "Rajesh Kumar", loc: "Chennai", text: "Excellent service! The team was very professional and handled our household items with utmost care. Highly recommended!", rating: 5 },
  { name: "Priya Sharma", loc: "Bangalore", text: "D Square made our office relocation stress-free. Everything was delivered on time and in perfect condition.", rating: 5 },
  { name: "Arun Patel", loc: "Mumbai", text: "Very affordable and reliable. The packing quality was outstanding. Will definitely use their services again.", rating: 5 },
  { name: "Meena Devi", loc: "Coimbatore", text: "From packing to unpacking, the entire team was courteous and efficient. Best packers in Tamil Nadu!", rating: 5 },
];

const galleryImages = [
  "https://megaltd.net/wp-content/uploads/Home-Unique-Selling-3.webp",
  "https://www.thepackersmovers.com/blog/wp-content/uploads/2020/01/packers-and-movers-india.jpg",
  "https://5.imimg.com/data5/SELLER/Default/2022/2/CS/AQ/MC/147388408/commercial-packers-and-movers-service-500x500.jpg",
  "https://tse4.mm.bing.net/th/id/OIP.zbwuui2lgnHG61v3BIWFQQHaGq?w=720&h=648&rs=1&pid=ImgDetMain&o=7&rm=3",
  "https://5.imimg.com/data5/SELLER/Default/2021/6/AH/GG/BZ/118718473/office-shifting-services-500x500.jpg",
  "https://www.bengalmovers.com/wp-content/uploads/2023/02/About-Sec-Image-500x628-1.webp",
  "https://tse4.mm.bing.net/th/id/OIP.A_B16Ktb4wpe5LJ2Y1--2gHaJ4?rs=1&pid=ImgDetMain&o=7&rm=3",
  "https://tse3.mm.bing.net/th/id/OIP.4jZ8KKxnp7SCcSFZFO0E4AHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
];

const partners = [
  { name: "SwiftMove", logo: "https://tse3.mm.bing.net/th/id/OIP.A_I55qUj00i7usKNGt4p0AHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { name: "CargoLink", logo: "https://tse2.mm.bing.net/th/id/OIP.-IYDSuq1UqkPDi9b69DjuQAAAA?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { name: "TransIndia", logo: "https://newprojects.99acres.com/projects/marwin_group_builders_and_developers/transindia_logo.jpg" },
  { name: "PackSafe", logo: "https://cdn.shopify.com/s/files/1/0335/5987/1619/files/Pacsafe_logo_002.png?v=1607384852" },
  { name: "MoveEasy", logo: "https://tse1.mm.bing.net/th/id/OIP.RH5O2UhKMNfFj73JwdaWuwAAAA?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { name: "FreightPro", logo: "https://tse3.mm.bing.net/th/id/OIP.5GVVOMhrnvbQ27F2OT9lSwHaEL?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { name: "ShipWell", logo: "https://tse2.mm.bing.net/th/id/OIP.GHxsmu0zQs6hxulU7wT2PAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { name: "LogiPrime", logo: "https://tse1.mm.bing.net/th/id/OIP.Tj3z85-wjObNnhz_QyV_GAHaBr?rs=1&pid=ImgDetMain&o=7&rm=3" },
];

const stats = [
  { number: "500+", label: "Happy Customers", icon: Users },
  { number: "100%", label: "Safe Delivery", icon: Shield },
  { number: "24/7", label: "Support Available", icon: Clock },
  { number: "50+", label: "Cities Covered", icon: MapPin },
  { number: "10+", label: "Years Experience", icon: Star },
  { number: "₹0", label: "Hidden Charges", icon: IndianRupee },
];

const serviceAreas = [
  { city: "Chennai", state: "Tamil Nadu", locations: "T Nagar, Anna Nagar, Adyar, Velachery" },
  { city: "Bangalore", state: "Karnataka", locations: "Indiranagar, Koramangala, Whitefield, Electronic City" },
  { city: "Mumbai", state: "Maharashtra", locations: "Andheri, Bandra, Powai, Navi Mumbai" },
  { city: "Coimbatore", state: "Tamil Nadu", locations: "RS Puram, Saibaba Colony, Peelamedu, Vadavalli" },
  { city: "Delhi", state: "Delhi", locations: "Dwarka, Rohini, Vasant Kunj, Saket" },
  { city: "Pune", state: "Maharashtra", locations: "Hinjewadi, Viman Nagar, Kothrud, Baner" },
];

const movingProcess = [
  { step: "01", title: "Book Your Move", desc: "Contact us via phone or website to schedule your move at your convenience.", icon: Phone },
  { step: "02", title: "Free Survey", desc: "Our expert conducts a free survey to assess your moving requirements.", icon: Users },
  { step: "03", title: "Custom Quote", desc: "Receive a transparent, customized quote based on your specific needs.", icon: IndianRupee },
  { step: "04", title: "Professional Packing", desc: "Our team uses premium materials to pack your belongings safely.", icon: Package },
  { step: "05", title: "Safe Transportation", desc: "Your items are loaded in our well-maintained vehicles for secure transit.", icon: Truck },
  { step: "06", title: "Timely Delivery", desc: "We deliver your belongings on time and help with unpacking.", icon: Home },
];

// Gallery Slideshow Component
const GallerySlideshow = ({ images }: { images: string[] }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="relative w-full max-w-6xl mx-auto">
      {/* Main Image Display */}
      <div className="relative h-[500px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            src={images[current]}
            alt={`Gallery image ${current + 1}`}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Navigation Arrows */}
        <button
          onClick={() => setCurrent((prev) => (prev - 1 + images.length) % images.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-all hover:scale-110"
          aria-label="Previous"
        >
          <ChevronLeft size={28} className="text-white" />
        </button>
        <button
          onClick={() => setCurrent((prev) => (prev + 1) % images.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-all hover:scale-110"
          aria-label="Next"
        >
          <ChevronRight size={28} className="text-white" />
        </button>

        {/* Counter Badge */}
        <div className="absolute top-6 right-6 px-4 py-2 rounded-full bg-black/40 backdrop-blur-sm text-white font-bold text-sm">
          {current + 1} / {images.length}
        </div>
      </div>

      {/* Thumbnail Strip */}
      <div className="flex gap-3 mt-6 overflow-x-auto pb-2">
        {images.map((img, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
              index === current
                ? 'border-secondary scale-110 shadow-lg'
                : 'border-white/20 opacity-60 hover:opacity-100 hover:scale-105'
            }`}
          >
            <img src={img} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="mt-4 h-1 bg-white/20 rounded-full overflow-hidden">
        <motion.div
          key={current}
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 4, ease: 'linear' }}
          className="h-full gradient-orange"
        />
      </div>
    </div>
  );
};

const HomePage = () => {
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);

  useEffect(() => { setTimeout(() => setLoading(false), 1800); }, []);

  const nextSlide = useCallback(() => setCurrent((p) => (p + 1) % slides.length), []);
  const prevSlide = useCallback(() => setCurrent((p) => (p - 1 + slides.length) % slides.length), []);

  useEffect(() => {
    const t = setInterval(nextSlide, 5000);
    return () => clearInterval(t);
  }, [nextSlide]);

  return (
    <>
      <LoadingScreen isLoading={loading} />
      <Layout>
        {/* Hero Slider */}
        <section className="relative h-[85vh] min-h-[500px] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0"
            >
              <img src={slides[current].img} alt={slides[current].title} className="w-full h-full object-cover" width={1920} height={1080} />
              <div className="absolute inset-0 gradient-hero" />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4">
              <motion.div
                key={`text-${current}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="max-w-2xl"
              >
                <h2 className="font-display text-4xl md:text-6xl font-extrabold text-primary-foreground leading-tight">
                  {slides[current].title}
                </h2>
                <p className="mt-4 text-xl text-primary-foreground/80 font-medium">{slides[current].sub}</p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link to="/contact" className="px-8 py-4 rounded-xl gradient-orange text-primary-foreground font-bold text-lg shadow-glow hover:scale-105 transition-transform">
                    Book Now
                  </Link>
                  <a href="tel:+919600961026" className="px-8 py-4 rounded-xl border-2 border-primary-foreground/30 text-primary-foreground font-bold text-lg hover:bg-primary-foreground/10 transition-all flex items-center gap-2">
                    <Phone size={20} /> Call Now
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
            {slides.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)} className={`w-3 h-3 rounded-full transition-all ${i === current ? "bg-secondary w-8" : "bg-primary-foreground/40"}`} />
            ))}
          </div>
          <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-secondary/20 transition-all" aria-label="Previous">
            <ChevronLeft className="text-primary-foreground" />
          </button>
          <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-secondary/20 transition-all" aria-label="Next">
            <ChevronRight className="text-primary-foreground" />
          </button>
        </section>

      
              
              
                 

      
                  
                 
            
                  
                  
        
      
      

        {/* Featured Showcase Section */}
        <section className="py-20 gradient-navy relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-40 h-40 rounded-full bg-secondary blur-3xl" />
            <div className="absolute bottom-20 right-10 w-60 h-60 rounded-full bg-secondary blur-3xl" />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <ScrollReveal>
              <div className="text-center mb-12">
                <span className="inline-block px-6 py-3 rounded-full bg-secondary/20 text-secondary font-bold text-sm uppercase tracking-wider mb-4 backdrop-blur-sm">
                  Premium Service
                </span>
                <h2 className="font-display text-4xl md:text-5xl font-extrabold text-primary-foreground leading-tight mb-4">
                  Excellence in Every Move
                </h2>
                <p className="mt-4 text-lg text-primary-foreground/70 max-w-2xl mx-auto">
                  Experience world-class relocation services with attention to every detail
                </p>
              </div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.2}>
              <div className="relative max-w-5xl mx-auto">
                {/* Main Image Card */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 group">
                  <motion.img
                    src={heroFeatured}
                    alt="Premium moving service"
                    className="w-full h-[500px] md:h-[600px] object-cover"
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    whileHover={{ scale: 1.05 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  
                  {/* Decorative Corner Elements */}
                  <div className="absolute top-0 left-0 w-32 h-32 border-t-4 border-l-4 border-secondary/50 rounded-tl-3xl" />
                  <div className="absolute bottom-0 right-0 w-32 h-32 border-b-4 border-r-4 border-secondary/50 rounded-br-3xl" />
                  
                  {/* Floating Badge */}
                  <div className="absolute top-8 right-8 px-6 py-3 rounded-full gradient-orange shadow-glow">
                    <span className="text-white font-bold text-sm uppercase tracking-wider">Premium Quality</span>
                  </div>
                  
                  {/* Bottom Content */}
                  <div className="absolute bottom-8 left-8 right-8">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 0.6 }}
                    >
                      <h3 className="font-display text-3xl md:text-4xl font-extrabold text-primary-foreground mb-3">
                        Professional Moving Solutions
                      </h3>
                      <p className="text-primary-foreground/80 text-lg mb-6 max-w-2xl">
                        Trusted by thousands for safe, reliable, and efficient relocation services across India
                      </p>
                      <div className="flex flex-wrap gap-4">
                        <Link to="/services" className="px-8 py-4 rounded-xl gradient-orange text-primary-foreground font-bold text-lg shadow-glow hover:scale-105 transition-transform inline-flex items-center gap-2">
                          Explore Services <ArrowRight size={20} />
                        </Link>
                        <a href="tel:+919600961026" className="px-8 py-4 rounded-xl border-2 border-primary-foreground/30 text-primary-foreground font-bold text-lg hover:bg-primary-foreground/10 transition-all flex items-center gap-2 backdrop-blur-sm">
                          <Phone size={20} /> Book Now
                        </a>
                      </div>
                    </motion.div>
                  </div>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute -top-6 -right-6 w-24 h-24 gradient-orange rounded-2xl opacity-30 blur-2xl" />
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-secondary/20 rounded-full blur-3xl" />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Video Showcase Section */}
        <section className="py-20 gradient-navy relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-40 h-40 rounded-full bg-secondary blur-3xl" />
            <div className="absolute bottom-20 right-10 w-60 h-60 rounded-full bg-secondary blur-3xl" />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <ScrollReveal>
              <div className="text-center mb-12">
                <span className="inline-block px-6 py-3 rounded-full bg-secondary/20 text-secondary font-bold text-sm uppercase tracking-wider mb-4 backdrop-blur-sm">
                  Watch & Experience
                </span>
                <h2 className="font-display text-4xl md:text-5xl font-extrabold text-primary-foreground leading-tight mb-4">
                  See Our Service in Action
                </h2>
                <p className="mt-4 text-lg text-primary-foreground/70 max-w-2xl mx-auto">
                  Discover how we make your relocation smooth and hassle-free
                </p>
              </div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.2}>
              <div className="relative max-w-5xl mx-auto">
                {/* Video Container with Modern Frame */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 group bg-black/40 backdrop-blur-sm">
                  {/* Decorative Elements */}
                  <div className="absolute -top-3 -left-3 w-24 h-24 gradient-orange rounded-full opacity-30 blur-2xl" />
                  <div className="absolute -bottom-3 -right-3 w-32 h-32 bg-secondary/30 rounded-full blur-3xl" />
                  
                  {/* Corner Accents */}
                  <div className="absolute top-0 left-0 w-20 h-20 border-t-4 border-l-4 border-secondary/60 rounded-tl-2xl z-10" />
                  <div className="absolute bottom-0 right-0 w-20 h-20 border-b-4 border-r-4 border-secondary/60 rounded-br-2xl z-10" />
                  
                  {/* Responsive Video Wrapper */}
                  <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                    <iframe
                      src="https://www.youtube.com/embed/lbzTyi8S650?autoplay=0&controls=1&rel=0&modestbranding=1"
                      title="D Square Packers and Movers Service Video"
                      className="absolute top-0 left-0 w-full h-full"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  
                  {/* Bottom Overlay Bar */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 gradient-orange opacity-80" />
                </div>
                
                {/* Play Button Hint (Optional decorative element) */}
                <div className="absolute -top-6 -right-6 w-20 h-20 gradient-orange rounded-2xl flex items-center justify-center shadow-glow transform rotate-12 hover:rotate-0 transition-transform duration-300">
                  <svg className="w-10 h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
              </div>
            </ScrollReveal>
            
            {/* Additional Info Cards Below Video */}
            <div className="grid md:grid-cols-3 gap-6 mt-16 max-w-5xl mx-auto">
              <ScrollReveal delay={0.3}>
                <div className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all hover:-translate-y-2">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl gradient-orange flex items-center justify-center shadow-glow">
                    <Shield size={32} className="text-primary-foreground" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-primary-foreground mb-2">Safe Handling</h3>
                  <p className="text-primary-foreground/60 text-sm">Professional care for your belongings</p>
                </div>
              </ScrollReveal>
              
              <ScrollReveal delay={0.4}>
                <div className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all hover:-translate-y-2">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl gradient-orange flex items-center justify-center shadow-glow">
                    <Clock size={32} className="text-primary-foreground" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-primary-foreground mb-2">On-Time Delivery</h3>
                  <p className="text-primary-foreground/60 text-sm">Punctual and reliable service</p>
                </div>
              </ScrollReveal>
              
              <ScrollReveal delay={0.5}>
                <div className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all hover:-translate-y-2">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl gradient-orange flex items-center justify-center shadow-glow">
                    <Users size={32} className="text-primary-foreground" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-primary-foreground mb-2">Expert Team</h3>
                  <p className="text-primary-foreground/60 text-sm">Trained professionals at your service</p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* About Preview */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <ScrollReveal>
                <img src={heroPacking} alt="About D Square" className="rounded-2xl shadow-card-hover w-full h-80 object-cover" loading="lazy" width={800} height={600} />
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <span className="text-sm font-bold tracking-widest uppercase text-secondary">About Us</span>
                <h2 className="font-display text-3xl md:text-4xl font-extrabold mt-2 text-foreground">Your Trusted Moving Partner</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  D Square Packers and Movers is a Coimbatore-based logistics company dedicated to providing top-notch relocation services. With years of experience and a team of trained professionals, we ensure your belongings reach their destination safely and on time.
                </p>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  We specialize in household shifting, office relocation, vehicle transport, warehousing, and more — all at affordable prices.
                </p>
                <Link to="/about" className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl gradient-orange text-primary-foreground font-bold shadow-glow hover:scale-105 transition-transform">
                  Read More <ArrowRight size={18} />
                </Link>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* CEO Message Section */}
        <section className="py-20 gradient-navy relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-40 h-40 rounded-full bg-secondary blur-3xl" />
            <div className="absolute bottom-20 right-10 w-60 h-60 rounded-full bg-secondary blur-3xl" />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <ScrollReveal>
              <div className="text-center mb-12">
                <span className="inline-block px-6 py-3 rounded-full bg-secondary/20 text-secondary font-bold text-sm uppercase tracking-wider mb-4 backdrop-blur-sm">
                  Leadership Message
                </span>
                <h2 className="font-display text-4xl md:text-5xl font-extrabold text-primary-foreground leading-tight mb-4">
                  A Message from Our CEO
                </h2>
              </div>
            </ScrollReveal>
            
            <div className="max-w-4xl mx-auto">
              <ScrollReveal delay={0.2}>
                <div className="relative">
                  {/* Glassmorphism Card */}
                  <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl">
                    <div className="flex flex-col md:flex-row items-center gap-8">
                      {/* Avatar */}
                      <div className="flex-shrink-0">
                        <div className="w-32 h-32 rounded-full gradient-orange p-1 shadow-glow">
                          <div className="w-full h-full rounded-full bg-white/10 flex items-center justify-center">
                            <span className="text-5xl font-bold text-primary-foreground">D</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1 text-center md:text-left">
                        <div className="mb-4">
                          <h3 className="font-display text-3xl font-extrabold text-primary-foreground mb-2">
                            Durga Devi
                          </h3>
                          <p className="text-secondary font-bold uppercase tracking-wider">
                            Chief Executive Officer
                          </p>
                        </div>
                        
                        {/* Quote Icon */}
                        <div className="flex justify-center md:justify-start mb-4">
                          <svg className="w-12 h-12 text-secondary/50" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M14.017 21v-3.999c0-1.104-.896-2-2-2h-5.008c-1.104 0-2 .896-2 2v3.999c0 1.104.896 2 2 2h5.008c1.104 0 2-.896 2-2zm-8.001-8.001h5.008c1.104 0 2-.896 2-2v-3.999c0-1.104-.896-2-2-2h-5.008c-1.104 0-2 .896-2 2v3.999c0 1.104.896 2 2 2zm14.984 0h-5.008c-1.104 0-2-.896-2-2v-3.999c0-1.104.896-2 2-2h5.008c1.104 0 2 .896 2 2v3.999c0 1.104-.896 2-2 2zm-8.001 8.001h5.008c1.104 0 2-.896 2-2v-3.999c0-1.104-.896-2-2-2h-5.008c-1.104 0-2 .896-2 2v3.999c0 1.104.896 2 2 2z"/>
                          </svg>
                        </div>
                        
                        <blockquote className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed italic mb-6">
                          "At D Square Packers and Movers, we don't just move your belongings – we move your trust. Every relocation is a promise we keep with dedication, care, and professionalism. Your satisfaction is our greatest achievement."
                        </blockquote>
                        
                        {/* Signature-style line */}
                        <div className="flex items-center justify-center md:justify-start gap-2">
                          <div className="w-16 h-0.5 bg-gradient-to-r from-secondary to-transparent" />
                          <span className="text-secondary font-semibold">Founder & CEO</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Decorative Elements */}
                  <div className="absolute -top-6 -right-6 w-24 h-24 gradient-orange rounded-2xl opacity-30 blur-2xl" />
                  <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-secondary/20 rounded-full blur-3xl" />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Image Gallery Slideshow */}
        <section className="py-20 bg-gradient-to-br from-muted via-primary to-muted relative overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-white blur-2xl" />
            <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-white blur-3xl" />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <ScrollReveal>
              <div className="text-center mb-12">
                <span className="inline-block px-6 py-3 rounded-full bg-secondary/20 text-secondary font-bold text-sm uppercase tracking-wider mb-4 backdrop-blur-sm">
                  Visual Excellence
                </span>
                <h2 className="font-display text-4xl md:text-5xl font-extrabold text-primary-foreground leading-tight mb-4">
                  Our Service Gallery
                </h2>
                <p className="mt-4 text-lg text-primary-foreground/70 max-w-2xl mx-auto">
                  Explore our professional packing and moving services through these captivating moments
                </p>
              </div>
            </ScrollReveal>
            
            <GallerySlideshow images={galleryImages} />
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-20 gradient-navy relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-40 h-40 rounded-full bg-secondary blur-3xl" />
            <div className="absolute bottom-20 right-10 w-60 h-60 rounded-full bg-secondary blur-3xl" />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <SectionHeading subtitle="Our Achievements" title="By The Numbers" description="Trusted by hundreds of satisfied customers across India" light />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mt-12">
              {stats.map((stat, index) => (
                <ScrollReveal key={stat.label} delay={index * 0.1}>
                  <div className="text-center p-6 rounded-2xl bg-primary-foreground/5 border border-primary-foreground/10 hover:bg-primary-foreground/10 transition-all duration-300 hover:-translate-y-2 group">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl gradient-orange flex items-center justify-center shadow-glow transform group-hover:scale-110 transition-transform duration-300">
                      <stat.icon size={28} className="text-primary-foreground" />
                    </div>
                    <div className="text-3xl md:text-4xl font-display font-extrabold text-secondary mb-2">{stat.number}</div>
                    <div className="text-sm text-primary-foreground/70 font-medium">{stat.label}</div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Moving Process Section */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4">
            <SectionHeading 
              subtitle="How It Works" 
              title="Your Moving Journey" 
              description="Simple 6-step process to make your relocation smooth and hassle-free" 
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
              {movingProcess.map((process, index) => (
                <ScrollReveal key={process.step} delay={index * 0.1}>
                  <div className="relative group">
                    <div className="bg-card rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2 h-full border border-border/50">
                      <div className="flex items-start justify-between mb-6">
                        <div className="w-16 h-16 rounded-2xl gradient-orange flex items-center justify-center shadow-glow">
                          <process.icon size={28} className="text-primary-foreground" />
                        </div>
                        <div className="text-5xl font-display font-extrabold text-secondary/20 group-hover:text-secondary/40 transition-colors">
                          {process.step}
                        </div>
                      </div>
                      <h3 className="font-display font-bold text-xl text-foreground mb-3">{process.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{process.desc}</p>
                    </div>
                    {index < movingProcess.length - 1 && (
                      <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-secondary/50 to-transparent transform -translate-y-1/2" />
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4">
            <SectionHeading subtitle="What We Offer" title="Our Services" description="Comprehensive relocation solutions tailored to your needs" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((s, i) => (
                <ScrollReveal key={s.title} delay={i * 0.1}>
                  <div className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2">
                    <div className="relative h-48 overflow-hidden">
                      <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" width={800} height={600} />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 w-12 h-12 rounded-xl gradient-orange flex items-center justify-center shadow-glow">
                        <s.icon size={22} className="text-primary-foreground" />
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-display font-bold text-lg text-foreground">{s.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 gradient-navy">
          <div className="container mx-auto px-4">
            <SectionHeading subtitle="Why D Square" title="Why Choose Us" description="We go above and beyond to deliver exceptional service" light />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {whyChoose.map((w, i) => (
                <ScrollReveal key={w.title} delay={i * 0.1}>
                  <div className="text-center p-6 rounded-2xl bg-primary-foreground/5 border border-primary-foreground/10 hover:bg-primary-foreground/10 transition-all">
                    <div className="w-16 h-16 mx-auto rounded-2xl gradient-orange flex items-center justify-center shadow-glow mb-4">
                      <w.icon size={28} className="text-primary-foreground" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-primary-foreground">{w.title}</h3>
                    <p className="mt-2 text-sm text-primary-foreground/60">{w.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Partner Slider */}
        <section className="py-16 bg-card overflow-hidden">
          <div className="container mx-auto px-4 mb-8">
            <SectionHeading subtitle="Our Network" title="Trusted Partners" />
          </div>
          <div className="relative">
            <div className="flex animate-marquee">
              {[...partners, ...partners].map((partner, i) => (
                <div 
                  key={i} 
                  className="flex-shrink-0 mx-6 w-48 h-32 rounded-xl bg-muted p-6 flex items-center justify-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                >
                  <img 
                    src={partner.logo} 
                    alt={partner.name}
                    className="max-w-full max-h-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Service Areas Section */}
        <section className="py-20 bg-gradient-to-br from-primary via-primary/95 to-secondary relative overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-white blur-2xl" />
            <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-white blur-3xl" />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <SectionHeading 
              subtitle="Where We Serve" 
              title="Our Service Locations" 
              description="Serving customers across major cities in India with comprehensive moving solutions" 
              light
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
              {serviceAreas.map((area, index) => (
                <ScrollReveal key={area.city} delay={index * 0.1}>
                  <div className="group bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 rounded-xl gradient-orange flex items-center justify-center shadow-glow flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <MapPin size={22} className="text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-xl text-primary-foreground">{area.city}</h3>
                        <p className="text-sm text-primary-foreground/60">{area.state}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs text-primary-foreground/50 uppercase tracking-wider font-semibold">Key Areas:</p>
                      <p className="text-sm text-primary-foreground/70 leading-relaxed">{area.locations}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
            <div className="text-center mt-12">
              <p className="text-lg text-primary-foreground/70 mb-4">Not sure if we service your area?</p>
              <a href="tel:+919600961026" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl gradient-orange text-primary-foreground font-bold text-lg shadow-glow hover:scale-105 transition-transform">
                <Phone size={20} /> Call Us to Confirm
              </a>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4">
            <SectionHeading subtitle="Testimonials" title="What Our Customers Say" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {testimonials.map((t, i) => (
                <ScrollReveal key={t.name} delay={i * 0.1}>
                  <div className="bg-card rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all h-full flex flex-col">
                    <Quote size={24} className="text-secondary mb-3" />
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1">{t.text}</p>
                    <div className="flex items-center gap-1 mt-3">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} size={14} className="fill-secondary text-secondary" />
                      ))}
                    </div>
                    <div className="mt-3 pt-3 border-t border-border">
                      <p className="font-display font-bold text-foreground text-sm">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.loc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 gradient-navy relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-secondary blur-3xl" />
            <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full bg-secondary blur-3xl" />
          </div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <ScrollReveal>
              <h2 className="font-display text-3xl md:text-5xl font-extrabold text-primary-foreground">Book Your Move Today</h2>
              <p className="mt-4 text-primary-foreground/70 text-lg max-w-xl mx-auto">
                Ready to relocate? Get a free quote and experience the D Square difference.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link to="/contact" className="px-8 py-4 rounded-xl gradient-orange text-primary-foreground font-bold text-lg shadow-glow hover:scale-105 transition-transform">
                  Book Now
                </Link>
                <a href="tel:+919600961026" className="px-8 py-4 rounded-xl border-2 border-primary-foreground/30 text-primary-foreground font-bold text-lg hover:bg-primary-foreground/10 transition-all flex items-center gap-2">
                  <Phone size={20} /> +91 9600961026
                </a>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default HomePage;
