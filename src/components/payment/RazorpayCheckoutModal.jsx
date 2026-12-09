import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Razorpay-style checkout overlay for demo mode (and fallback UI).
 * Opens when user clicks Pay Now on the demo payment page.
 */
const RazorpayCheckoutModal = ({
  open,
  amount,
  phone,
  onClose,
  onSuccess,
  processing,
}) => {
  const [method, setMethod] = useState("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [localError, setLocalError] = useState("");

  if (!open) return null;

  const handlePay = () => {
    setLocalError("");

    if (method === "upi") {
      if (!upiId.trim() || !upiId.includes("@")) {
        setLocalError("Enter a valid UPI ID (e.g. name@upi)");
        return;
      }
    } else if (method === "card") {
      if (cardNumber.replace(/\s/g, "").length < 12) {
        setLocalError("Enter a valid card number");
        return;
      }
      if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) {
        setLocalError("Expiry must be MM/YY");
        return;
      }
      if (cardCvv.length < 3) {
        setLocalError("Enter CVV");
        return;
      }
    }

    onSuccess({ method });
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/55"
            onClick={processing ? undefined : onClose}
          />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.25 }}
            className="relative w-full sm:max-w-md bg-white sm:rounded-2xl rounded-t-2xl shadow-2xl overflow-hidden z-10"
          >
            {/* Razorpay-like header */}
            <div className="bg-[#072654] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center font-bold text-[#3395FF]">
                  R
                </div>
                <div>
                  <p className="text-sm font-semibold tracking-wide">Razorpay</p>
                  <p className="text-[11px] text-white/70">Secured Checkout</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                disabled={processing}
                className="text-white/70 hover:text-white text-xl leading-none px-1"
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider">
                  Therapy session
                </p>
                <p className="text-sm text-slate-600 mt-0.5">{phone}</p>
              </div>
              <p className="text-xl font-semibold text-slate-900">₹{amount}</p>
            </div>

            <div className="px-5 py-4 space-y-4">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Choose payment method
              </p>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "upi", label: "UPI" },
                  { id: "card", label: "Card" },
                  { id: "netbanking", label: "Netbanking" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setMethod(item.id);
                      setLocalError("");
                    }}
                    className={`py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                      method === item.id
                        ? "border-[#3395FF] bg-[#E8F3FF] text-[#072654]"
                        : "border-slate-200 text-slate-600 hover:border-slate-300"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {method === "upi" && (
                <div>
                  <label className="block text-xs text-slate-500 mb-1.5">
                    UPI ID
                  </label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="yourname@upi"
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-[#3395FF] text-sm"
                  />
                </div>
              )}

              {method === "card" && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-slate-500 mb-1.5">
                      Card Number
                    </label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) =>
                        setCardNumber(
                          e.target.value.replace(/\D/g, "").slice(0, 16)
                        )
                      }
                      placeholder="4111 1111 1111 1111"
                      className="w-full px-3 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-[#3395FF] text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-slate-500 mb-1.5">
                        Expiry
                      </label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM/YY"
                        className="w-full px-3 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-[#3395FF] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-500 mb-1.5">
                        CVV
                      </label>
                      <input
                        type="password"
                        value={cardCvv}
                        onChange={(e) =>
                          setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 4))
                        }
                        placeholder="•••"
                        className="w-full px-3 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-[#3395FF] text-sm"
                      />
                    </div>
                  </div>
                </div>
              )}

              {method === "netbanking" && (
                <p className="text-sm text-slate-500">
                  Demo: select any bank and continue to complete payment.
                </p>
              )}

              {localError && (
                <p className="text-sm text-red-600">{localError}</p>
              )}

              <button
                type="button"
                onClick={handlePay}
                disabled={processing}
                className="w-full py-3.5 rounded-lg bg-[#3395FF] hover:bg-[#2b7fd9] text-white font-semibold text-sm disabled:opacity-60 transition-colors"
              >
                {processing ? "Processing..." : `Pay ₹${amount}`}
              </button>

              <p className="text-[10px] text-center text-slate-400 pb-1">
                Powered by Razorpay · Demo checkout (no real charge)
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default RazorpayCheckoutModal;
