import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tag, Copy, Check, X } from "lucide-react";
import { offers } from "../data/cakeData";

export default function OffersBanner() {
  const [copied, setCopied] = useState(null);
  const [dismissed, setDismissed] = useState(false);

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code).catch(() => {});
    setCopied(code);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <AnimatePresence>
      {!dismissed && (
        <section className="py-16 relative overflow-hidden bg-gradient-to-r from-rose-500 via-pink-500 to-violet-500">
          {/* Animated pattern */}
          <div className="absolute inset-0 pattern-dots opacity-10" />
          <div className="absolute inset-0 overflow-hidden">
            {["🎂", "🧁", "🍰", "💝", "⭐"].map((e, i) => (
              <motion.div
                key={i}
                className="absolute text-4xl opacity-10 select-none"
                style={{ left: `${10 + i * 20}%`, top: `${20 + (i % 2) * 40}%` }}
                animate={{ y: [0, -20, 0], rotate: [0, 15, -15, 0] }}
                transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.5 }}
              >
                {e}
              </motion.div>
            ))}
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="text-center mb-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1.5 text-white text-sm font-medium mb-4"
              >
                <Tag size={14} />
                Limited Time Offers
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="font-display text-3xl sm:text-4xl font-bold text-white mb-2"
              >
                🎉 Sweet Deals Just for You!
              </motion.h2>
              <p className="text-white/80 text-base">Copy a code below and use it at checkout</p>
            </div>

            {/* Offer cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
              {offers.map((offer, i) => (
                <motion.div
                  key={offer.code}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="bg-white/15 backdrop-blur-sm border border-white/30 rounded-2xl p-5 text-white text-center"
                >
                  <div className="font-display text-3xl font-bold mb-1">{offer.label}</div>
                  <div className="text-white/80 text-sm mb-4">{offer.desc}</div>
                  <button
                    onClick={() => handleCopy(offer.code)}
                    className="flex items-center justify-center gap-2 w-full py-2.5 bg-white/20 hover:bg-white/30 rounded-xl text-sm font-bold tracking-wide border border-white/40 transition-all"
                  >
                    {copied === offer.code ? (
                      <><Check size={14} className="text-emerald-300" /> Copied!</>
                    ) : (
                      <><Copy size={14} /> {offer.code}</>
                    )}
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </AnimatePresence>
  );
}
