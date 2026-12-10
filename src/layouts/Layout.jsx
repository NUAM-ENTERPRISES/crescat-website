import { useState, useEffect } from "react";
import { AnimatePresence, useReducedMotion } from "framer-motion";
import Header from "./Header";
import Footer from "./Footer";
import Loader from "../components/common/Loader";
import WhatsAppWidget from "../components/common/WhatsAppWidget";
import ScrollToTop from "../components/common/ScrollToTop";
import PageTransition from "../components/common/PageTransition";

const Layout = () => {
  const reduce = useReducedMotion();
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsInitialLoad(false), reduce ? 350 : 1250);
    return () => clearTimeout(timer);
  }, [reduce]);

  return (
    <div className="min-h-screen bg-white">
      {!isInitialLoad && (
        <>
          <ScrollToTop />
          <Header />
          <main className="overflow-x-clip pb-20 sm:pb-0 safe-bottom">
            <PageTransition />
          </main>
          <Footer />
          <WhatsAppWidget />
        </>
      )}

      <AnimatePresence>
        {isInitialLoad && <Loader key="global-loader" />}
      </AnimatePresence>
    </div>
  );
};

export default Layout;