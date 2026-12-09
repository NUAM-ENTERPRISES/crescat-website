import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Dialog, DialogPanel } from "@headlessui/react";
import { Bars3Icon, XMarkIcon, PhoneIcon } from "@heroicons/react/24/outline";
import Logo from "../components/common/Logo";
import { siteContent } from "../data/siteContent";
import { easePremium } from "../utils/motion";

const navLinkClass = (solid, isActive) => {
  const base = "nav-link";
  const theme = solid ? "nav-link-dark" : "nav-link-light";
  const active = isActive ? "nav-link-active" : "";
  return `${base} ${theme} ${active}`;
};

const drawerList = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.12 },
  },
};

const drawerItem = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: easePremium },
  },
};

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const { contact, company } = siteContent;
  const primaryPhone = contact.phones[0];
  const telHref = `tel:${primaryPhone.replace(/\s/g, "")}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const solidHeader = !isHome || scrolled;
  const headerBg = solidHeader
    ? "bg-white/95 backdrop-blur-xl border-b border-black/[0.06] shadow-[0_8px_32px_rgba(0,0,0,0.06)]"
    : "bg-gradient-to-b from-black/50 via-black/20 to-transparent";

  return (
    <>
      <motion.header
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: easePremium, delay: 0.12 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-[background,box-shadow,border] duration-500 pt-[env(safe-area-inset-top,0px)] ${headerBg}`}
      >
        <motion.p
          className={`hidden lg:block text-center text-[0.625rem] font-['Montserrat'] font-semibold uppercase tracking-[0.28em] border-b transition-colors duration-500 ${
            solidHeader
              ? "text-[var(--crescat-muted)] border-black/[0.05] py-2 bg-[var(--crescat-surface)]/80"
              : "text-white/70 border-white/10 py-2.5 bg-black/25 backdrop-blur-sm"
          }`}
        >
          {company.badge}
        </motion.p>

        <div className="container-custom flex items-center justify-between gap-4 min-h-[3.75rem] md:min-h-[4.25rem] py-3 md:py-0">
          <Logo light={!solidHeader} />

          <nav
            className={`hidden lg:flex items-center gap-1 xl:gap-2 px-2 py-1.5 rounded-full border transition-colors duration-500 ${
              solidHeader
                ? "bg-[var(--crescat-surface)]/90 border-black/[0.06]"
                : "bg-white/[0.08] border-white/15 backdrop-blur-md"
            }`}
            aria-label="Main"
          >
            {siteContent.nav.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `${navLinkClass(solidHeader, isActive)} !pb-2 px-3 xl:px-4`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href={telHref}
              className={`hidden md:inline-flex items-center gap-2 font-['Montserrat'] text-[0.65rem] font-semibold uppercase tracking-[0.14em] transition-colors ${
                solidHeader ? "text-[var(--crescat-gray)] hover:text-[#E4271F]" : "text-white/85 hover:text-white"
              }`}
            >
              <span
                className={`w-9 h-9 flex items-center justify-center border transition-colors ${
                  solidHeader
                    ? "border-[var(--crescat-border)] text-[#E4271F]"
                    : "border-white/25 text-white"
                }`}
              >
                <PhoneIcon className="w-4 h-4" />
              </span>
              <span className="hidden xl:inline">{primaryPhone}</span>
            </a>
            <Link
              to="/contact"
              className="hidden lg:inline-flex btn-red btn-inline-sm btn-shine !py-3 !px-5 !text-[0.65rem]"
            >
              Get In Touch
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className={`lg:hidden w-11 h-11 flex items-center justify-center touch-manipulation transition-all ${
                solidHeader
                  ? "bg-[#E4271F] text-white shadow-[var(--shadow-red)]"
                  : "bg-white/10 text-white border border-white/30 backdrop-blur-sm hover:bg-[#E4271F] hover:border-[#E4271F]"
              }`}
              aria-label="Open menu"
            >
              <Bars3Icon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.header>

      <Dialog open={menuOpen} onClose={setMenuOpen} className="lg:hidden relative z-[60]">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          aria-hidden="true"
        />
        <div className="fixed inset-0 flex justify-end pointer-events-none">
          <DialogPanel className="pointer-events-auto w-full max-w-[min(100%,24rem)] min-h-full flex flex-col bg-[#0A0A0A] shadow-2xl border-l border-white/10">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="flex flex-col flex-1 min-h-0 safe-bottom"
            >
              <div className="h-1 bg-[#E4271F] shrink-0" />

              <div className="flex justify-between items-center px-6 pt-6 pb-4">
                <Logo light />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="w-11 h-11 border border-white/15 flex items-center justify-center text-white/90 hover:text-white hover:border-[#E4271F]/50 transition-colors touch-manipulation"
                  aria-label="Close menu"
                >
                  <XMarkIcon className="w-6 h-6" />
                </button>
              </div>

              <p className="px-6 text-[0.625rem] font-['Montserrat'] font-bold uppercase tracking-[0.22em] text-[#E4271F] mb-6">
                {company.badge}
              </p>

              <motion.nav
                variants={drawerList}
                initial="hidden"
                animate="visible"
                className="flex flex-col gap-1 px-4 flex-1 overflow-y-auto"
                aria-label="Mobile"
              >
                {siteContent.nav.map((item, i) => (
                  <motion.div key={item.path} variants={drawerItem}>
                    <NavLink
                      to={item.path}
                      end={item.path === "/"}
                      onClick={() => setMenuOpen(false)}
                      className={({ isActive }) =>
                        `group flex items-center gap-4 py-4 px-3 border-b border-white/[0.06] transition-colors touch-manipulation ${
                          isActive ? "text-[#E4271F]" : "text-white/85 hover:text-white"
                        }`
                      }
                    >
                      <span className="font-mono text-xs text-white/35 group-hover:text-[#E4271F]/80 w-6">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-['Montserrat'] text-sm font-semibold uppercase tracking-[0.2em] flex-1">
                        {item.label}
                      </span>
                      <span className="w-8 h-px bg-[#E4271F] scale-x-0 group-hover:scale-x-100 origin-right transition-transform" />
                    </NavLink>
                  </motion.div>
                ))}
              </motion.nav>

              <div className="p-6 mt-auto space-y-4 bg-[#0d0d0d] border-t border-white/10">
                <a
                  href={telHref}
                  className="flex items-center gap-3 text-sm text-white/70 hover:text-white transition-colors"
                >
                  <span className="w-10 h-10 border border-[#E4271F]/40 flex items-center justify-center text-[#E4271F] shrink-0">
                    <PhoneIcon className="w-5 h-5" />
                  </span>
                  {primaryPhone}
                </a>
                <Link
                  to="/contact"
                  className="btn-red btn-shine w-full justify-center"
                  onClick={() => setMenuOpen(false)}
                >
                  Contact Us
                </Link>
              </div>
            </motion.div>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
};

export default Header;