import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { siteContent } from "../../data/siteContent";

const WhatsAppWidget = () => {
  const [open, setOpen] = useState(true);

  return (
    <AnimatePresence mode="wait">
      {!open ? (
        <motion.button
          key="fab"
          type="button"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          onClick={() => setOpen(true)}
          className="fixed z-40 w-14 h-14 bg-[#25D366] rounded-full shadow-[0_8px_32px_rgba(37,211,102,0.45)] flex items-center justify-center text-white hover:scale-105 transition-transform right-4 sm:right-6 bottom-[max(1rem,env(safe-area-inset-bottom))]"
          aria-label="Open WhatsApp chat"
        >
          <WhatsAppIcon className="w-7 h-7" />
        </motion.button>
      ) : (
        <motion.div
          key="card"
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.96 }}
          className="fixed z-40 w-[calc(100%-2rem)] max-w-[19rem] bg-white rounded-2xl shadow-2xl border border-black/5 overflow-hidden right-4 left-4 sm:left-auto sm:right-6 mx-auto sm:mx-0 bottom-[max(1rem,env(safe-area-inset-bottom))]"
        >
          <div className="h-1 bg-gradient-to-r from-[#25D366] to-[#1fb855]" />
          <div className="p-5 relative">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#F5F5F5] flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
              aria-label="Close"
            >
              <XMarkIcon className="w-4 h-4" />
            </button>
            <p className="font-['Montserrat'] font-bold text-[#0A0A0A] text-sm pr-8 mb-1">
              New Openings
            </p>
            <p className="text-xs text-[var(--crescat-muted)] mb-4">Chat with our recruitment desk</p>
            <a
              href={siteContent.contact.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white font-semibold text-sm py-3 rounded-xl hover:bg-[#1fb855] transition-colors shadow-lg shadow-[#25D366]/25"
            >
              <WhatsAppIcon className="w-5 h-5" />
              WhatsApp Us
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const WhatsAppIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default WhatsAppWidget;