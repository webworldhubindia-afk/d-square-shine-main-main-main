import { motion, AnimatePresence } from "framer-motion";
import { Truck } from "lucide-react";

const LoadingScreen = ({ isLoading }: { isLoading: boolean }) => (
  <AnimatePresence>
    {isLoading && (
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed inset-0 z-[100] gradient-navy flex flex-col items-center justify-center"
      >
        <motion.div
          animate={{ x: ["-100px", "100px", "-100px"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <Truck size={48} className="text-secondary" />
        </motion.div>
        <div className="mt-6 w-48 h-1 bg-primary-foreground/20 rounded-full overflow-hidden">
          <motion.div
            className="h-full gradient-orange rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        </div>
        <p className="mt-4 text-primary-foreground/70 text-sm font-medium">D Square Packers & Movers</p>
      </motion.div>
    )}
  </AnimatePresence>
);

export default LoadingScreen;
