import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import { ArrowRightIcon, Bars3Icon, EnvelopeIcon, PhoneIcon, XMarkIcon } from "@heroicons/react/24/outline";
import Logo from "../components/common/Logo";
import { siteContent } from "../data/siteContent";
import { easePremium } from "../utils/motion";

const drawerList = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.14 } },
};

const drawerItem = {
  hidden: { opacity: 0, x: 36 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: easePremium } },
};

const spring = { type: "spring", stiffness: 420, damping: 34 };

const Header = () => {
  const reduce = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [hovered, setHovered] = useState(null);
  const { pathname } = useLocation();
  const { contact, company } = siteContent;
  const primaryPhone = contact.phones[0];
  const telHref = `tel:${primaryPhone.replace(/\s/g, "")}`;
  const mailHref = `mailto:${contact.emails[0]}`;

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 8);
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
    setHovered(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={reduce ? false : { y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: easePremium }}
        className="fixed top-0 right-0 left-0 z-50 pt-[env(safe-area-inset-top,0px)]"
      >
        <div className="hidden overflow-hidden bg-[#111111] text-white/75 sm:block">
          <div className="container-custom flex h-9 items-center justify-between text-[0.68rem] font-medium tracking-wide">
            <motion.span
              initial={reduce ? false : { opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.15, ease: easePremium }}
              className="inline-flex items-center gap-2"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E10600] opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#E10600]" />
              </span>
              {company.badge}
            </motion.span>
            <motion.span
              initial={reduce ? false : { opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: easePremium }}
              className="flex items-center gap-5"
            >
              <a href={telHref} className="group inline-flex items-center gap-1.5 transition-colors duration-300 hover:text-white">
                <PhoneIcon className="h-3 w-3 text-[#E10600]" />
                {primaryPhone}
              </a>
              <a href={mailHref} className="group inline-flex items-center gap-1.5 transition-colors duration-300 hover:text-white">
                <EnvelopeIcon className="h-3 w-3 text-[#E10600]" />
                {contact.emails[0]}
              </a>
            </motion.span>
          </div>
        </div>

        <div
          className={`relative border-b border-[#E6E6E6] bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
            scrolled ? "shadow-[0_12px_32px_rgba(17,17,17,0.08)]" : ""
          }`}
        >
          <div className="container-custom flex h-[4.25rem] items-center justify-between gap-4">
            <motion.div whileHover={reduce ? undefined : { y: -1 }} transition={spring}>
              <Logo />
            </motion.div>

            <nav
              className="hidden items-center gap-7 lg:flex"
              aria-label="Main"
              onMouseLeave={() => setHovered(null)}
            >
              {siteContent.nav.map((item, index) => (
                <motion.div
                  key={item.path}
                  initial={reduce ? false : { opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.12 + index * 0.05, ease: easePremium }}
                >
                  <NavLink
                    to={item.path}
                    end={item.path === "/"}
                    onMouseEnter={() => setHovered(item.path)}
                    className={({ isActive }) =>
                      `relative py-1 text-[0.78rem] font-semibold tracking-wide ${
                        isActive ? "text-[#E10600]" : "text-[#3A3A3A] hover:text-[#111111]"
                      }`
                    }
                  >
                    {({ isActive }) => {
                      const marked = hovered ? hovered === item.path : isActive;
                      return (
                        <>
                          {hovered === item.path && !reduce && (
                            <motion.span
                              layoutId="nav-wash"
                              className="absolute inset-x-[-0.6rem] inset-y-[-0.45rem] bg-[#F3F3F3]"
                              transition={spring}
                            />
                          )}
                          <span className="relative">{item.label}</span>
                          {marked &&
                            (reduce ? (
                              <span className="absolute right-0 -bottom-1.5 left-0 h-0.5 bg-[#E10600]" />
                            ) : (
                              <motion.span
                                layoutId="nav-indicator"
                                className="absolute right-0 -bottom-1.5 left-0 h-0.5 bg-[#E10600]"
                                transition={spring}
                              />
                            ))}
                        </>
                      );
                    }}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <motion.a
                href={telHref}
                whileHover={reduce ? undefined : { y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="hidden h-10 w-10 items-center justify-center border border-[#E6E6E6] text-[#111111] transition-colors duration-300 hover:border-[#E10600] hover:bg-[#E10600] hover:text-white md:inline-flex"
                aria-label={`Call ${primaryPhone}`}
              >
                <PhoneIcon className="h-4 w-4" />
              </motion.a>
              <Link
                to="/contact"
                className="btn-shine group relative hidden items-center gap-2 overflow-hidden bg-[#E10600] px-4 py-2.5 text-[0.72rem] font-semibold tracking-[0.12em] text-white uppercase transition-colors duration-300 hover:bg-[#B80500] lg:inline-flex"
              >
                Get in touch
                <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <motion.button
                type="button"
                onClick={() => setMenuOpen(true)}
                whileTap={{ scale: 0.94 }}
                className="inline-flex h-10 w-10 items-center justify-center bg-[#111111] text-white transition-colors duration-300 hover:bg-[#E10600] lg:hidden"
                aria-label="Open menu"
              >
                <Bars3Icon className="h-5 w-5" />
              </motion.button>
            </div>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-[#E6E6E6]" aria-hidden>
            <div className="h-full bg-[#E10600]" style={{ width: `${progress * 100}%` }} />
          </div>
        </div>
      </motion.header>

      <Dialog open={menuOpen} onClose={setMenuOpen} className="relative z-[60] lg:hidden">
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-black/60 backdrop-blur-sm transition duration-300 data-closed:opacity-0"
        />
        <div className="fixed inset-0 flex justify-end">
          <DialogPanel
            transition
            className="flex h-full w-full max-w-sm flex-col bg-[#111111] text-white shadow-2xl transition duration-500 ease-out data-closed:translate-x-full"
          >
            <motion.div
              className="h-1 shrink-0 origin-left bg-[#E10600]"
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.45, ease: easePremium }}
            />
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <Logo light />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="flex h-10 w-10 items-center justify-center border border-white/15 text-white transition-colors hover:border-[#E10600] hover:text-[#E10600]"
                aria-label="Close menu"
              >
                <motion.span
                  className="inline-flex"
                  initial={reduce ? false : { rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  transition={{ duration: 0.35, ease: easePremium }}
                >
                  <XMarkIcon className="h-5 w-5" />
                </motion.span>
              </button>
            </div>
            <p className="px-5 pt-6 text-[0.62rem] font-bold uppercase tracking-[0.22em] text-[#E10600]">{company.badge}</p>
            <motion.nav
              variants={reduce ? undefined : drawerList}
              initial={reduce ? false : "hidden"}
              animate="visible"
              className="flex flex-1 flex-col px-5 py-3"
              aria-label="Mobile"
            >
              {siteContent.nav.map((item, index) => (
                <motion.div key={item.path} variants={reduce ? undefined : drawerItem}>
                  <NavLink
                    to={item.path}
                    end={item.path === "/"}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `group flex items-center justify-between border-b border-white/10 py-4 ${
                        isActive ? "text-white" : "text-white/70"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className="flex items-center gap-4">
                          <span className="font-['Manrope'] text-xs font-bold text-[#E10600]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="text-2xl font-extrabold tracking-tight">{item.label}</span>
                        </span>
                        <span
                          className={`h-px bg-[#E10600] transition-all duration-300 ${
                            isActive ? "w-6" : "w-0 group-hover:w-6"
                          }`}
                        />
                      </>
                    )}
                  </NavLink>
                </motion.div>
              ))}
            </motion.nav>
            <div className="space-y-4 border-t border-white/10 p-5">
              <a href={telHref} className="flex items-center gap-3 text-sm text-white/80">
                <span className="flex h-10 w-10 items-center justify-center bg-[#E10600] text-white">
                  <PhoneIcon className="h-4 w-4" />
                </span>
                {primaryPhone}
              </a>
              <a href={mailHref} className="flex items-center gap-3 text-sm text-white/80">
                <span className="flex h-10 w-10 items-center justify-center border border-white/15 text-white">
                  <EnvelopeIcon className="h-4 w-4" />
                </span>
                {contact.emails[0]}
              </a>
              <Link to="/contact" onClick={() => setMenuOpen(false)} className="btn-red btn-shine w-full justify-center">
                Get in touch
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
};

export default Header;
