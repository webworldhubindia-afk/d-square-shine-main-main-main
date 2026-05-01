import { useState, useEffect } from "react";
import { Phone, MessageCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const FloatingContact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showOptions, setShowOptions] = useState(false);

  useEffect(() => {
    // Show buttons after scrolling down a bit
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const phoneNumber = "+919600961026";
  const whatsappMessage = "Hello! I'm interested in your packing and moving services. Can you help me?";

  const handleCall = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  const handleWhatsApp = () => {
    window.open(
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`,
      "_blank"
    );
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Main Floating Button */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
          >
            {/* Contact Options */}
            <AnimatePresence>
              {showOptions && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.8 }}
                  transition={{ delay: 0.1 }}
                  className="flex flex-col gap-3 mb-2"
                >
                  {/* Call Button */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleCall}
                    className="group flex items-center gap-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-5 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Phone size={20} />
                    <span className="font-bold text-sm">Call Now</span>
                  </motion.button>

                  {/* WhatsApp Button */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleWhatsApp}
                    className="group flex items-center gap-3 bg-gradient-to-r from-green-500 to-green-600 text-white px-5 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <MessageCircle size={20} />
                    <span className="font-bold text-sm">WhatsApp</span>
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Toggle Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowOptions(!showOptions)}
              className={`w-16 h-16 rounded-full gradient-orange shadow-glow flex items-center justify-center transition-all duration-300 ${
                showOptions ? "rotate-90" : ""
              }`}
              aria-label="Contact options"
            >
              {showOptions ? (
                <X size={28} className="text-primary-foreground" />
              ) : (
                <div className="relative">
                  <MessageCircle size={28} className="text-primary-foreground" />
                  {/* Pulse effect */}
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping" />
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full" />
                </div>
              )}
            </motion.button>
          </motion.div>

          {/* Tooltip on first load */}
          <AnimatePresence>
            {!showOptions && isVisible && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ delay: 1 }}
                className="fixed bottom-24 right-24 z-50 bg-card border border-border rounded-lg p-3 shadow-card max-w-xs hidden md:block"
              >
                <p className="text-sm text-foreground font-medium">
                  Need help? Chat with us on WhatsApp or give us a call! 💬
                </p>
                <div className="absolute bottom-0 right-8 translate-y-1/2 rotate-45 w-3 h-3 bg-card border-r border-b border-border" />
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </AnimatePresence>
  );
};

export default FloatingContact;
