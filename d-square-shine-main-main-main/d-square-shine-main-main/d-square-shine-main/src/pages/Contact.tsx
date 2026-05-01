import { useState } from "react";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { Phone, Mail, MapPin, Send, MessageCircle, Smartphone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you shortly.",
    });
    setForm({ name: "", phone: "", email: "", message: "" });
  };

  return (
    <Layout>
      {/* HERO */}
      <section className="relative py-20 gradient-navy">
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal>
            <span className="text-secondary font-bold text-sm uppercase tracking-widest">
              Get In Touch
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-extrabold text-primary-foreground mt-2">
              Contact Us
            </h1>
            <p className="mt-4 text-primary-foreground/70 max-w-2xl mx-auto">
              We'd love to hear from you. Reach out for a free quote!
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* CONTACT INFO */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          
          {/* Direct Action Buttons */}
          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-6 mb-12">
              <a
                href="https://wa.me/919600961026?text=Hello!%20I'm%20interested%20in%20your%20packing%20and%20moving%20services.%20Can%20you%20help%20me?"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-3"
              >
                <MessageCircle size={24} />
                <span className="font-bold text-lg">Chat on WhatsApp</span>
              </a>
              <a
                href="tel:+919600961026"
                className="group bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-3"
              >
                <Smartphone size={24} />
                <span className="font-bold text-lg">Call Now</span>
              </a>
            </div>
          </ScrollReveal>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: MapPin,
                title: "Our Office",
                lines: [
                  "Door No. 4/120 Ground Floor",
                  "Ashok Nagar West, TVS Nagar",
                  "Kavundampalayam, Coimbatore",
                  "Tamil Nadu 641030, India",
                ],
              },
              {
                icon: Phone,
                title: "Phone Numbers",
                lines: ["+91 9600961026", "+91 9600961036"],
              },
              {
                icon: Mail,
                title: "Email Address",
                lines: [
                  "Info@dsquarepackersandmovers.co.in",
                  "Dsquarepackersandmovers@gmail.com",
                ],
              },
            ].map((c, i) => (
              <ScrollReveal key={c.title} delay={i * 0.1}>
                <div className="bg-card rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all text-center h-full">
                  <div className="w-14 h-14 mx-auto rounded-2xl gradient-orange flex items-center justify-center shadow-glow mb-4">
                    <c.icon size={24} className="text-primary-foreground" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-foreground">
                    {c.title}
                  </h3>
                  {c.lines.map((l) => (
                    <p key={l} className="text-sm text-muted-foreground mt-1">
                      {l}
                    </p>
                  ))}
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* FORM + MAP */}
          <div className="grid lg:grid-cols-2 gap-8">
            
            {/* FORM */}
            <ScrollReveal>
              <div className="bg-card rounded-2xl p-8 shadow-card">
                <h3 className="font-display text-2xl font-extrabold text-foreground mb-6">
                  Send Us a Message
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:ring-2 focus:ring-secondary"
                  />

                  <input
                    type="tel"
                    placeholder="Phone Number"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:ring-2 focus:ring-secondary"
                  />

                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:ring-2 focus:ring-secondary"
                  />

                  <textarea
                    placeholder="Your Message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:ring-2 focus:ring-secondary resize-none"
                  />

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl gradient-orange text-white font-bold flex justify-center items-center gap-2"
                  >
                    <Send size={18} /> Send Message
                  </button>
                </form>
              </div>
            </ScrollReveal>

            {/* MAP */}
            <ScrollReveal delay={0.2}>
              <div className="bg-card rounded-2xl p-6 shadow-card h-full">
                
                <h3 className="font-display text-2xl font-extrabold text-foreground mb-2">
                  Our Location
                </h3>

                {/* Name FIX (always visible) */}
                <p className="text-muted-foreground mb-4 flex items-center gap-2 font-semibold text-lg">
                  <MapPin size={18} className="text-secondary" />
                  Ashok Nagar West
                </p>

                {/* CLICKABLE MAP */}
                <a
                  href="https://maps.app.goo.gl/2uezZbkAYMb1wMxdA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all"
                >
                  <iframe
                    src="https://www.google.com/maps?q=Ashok+Nagar+West,+Coimbatore,+Tamil+Nadu&z=17&output=embed"
                    width="100%"
                    height="450px"
                    style={{ border: 0 }}
                    loading="lazy"
                    title="Ashok Nagar West Map"
                  ></iframe>
                </a>

                <p className="text-xs text-muted-foreground mt-3 text-center">
                  Click on the map to open in Google Maps
                </p>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;