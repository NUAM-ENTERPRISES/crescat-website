import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Header from "./Header";
import Footer from "./Footer";
import Loader from "../components/common/Loader";
import WhatsAppWidget from "../components/common/WhatsAppWidget";
import ScrollToTop from "../components/common/ScrollToTop";
import PageTransition from "../components/common/PageTransition";

const Layout = () => {
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsInitialLoad(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-white min-h-screen">
      <AnimatePresence mode="wait">
        {isInitialLoad && <Loader key="global-loader" />}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isInitialLoad ? 0 : 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <ScrollToTop />
        <Header />
        <main className="overflow-x-clip pb-20 sm:pb-0 safe-bottom">
          <PageTransition />
        </main>
        <Footer />
        <WhatsAppWidget />
      </motion.div>
    </div>
  );
};

export default Layout;