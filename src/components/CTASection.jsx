import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-24 bg-cream-50 relative overflow-hidden">
      <div className="absolute inset-0 pattern-dots opacity-15 pointer-events-none" />
      {/* Blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 blob bg-rose-200/30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 blob-2 bg-lavender-200/20 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 150 }}
          className="text-8xl mb-6"
        >
          🎂
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-accent text-2xl text-rose-400 mb-3"
        >
          Ready to celebrate?
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-stone-800 leading-tight mb-5"
        >
          Let's Create Something<br />
          <span className="text-gradient">Truly Unforgettable</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-stone-500 text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Whether it's a birthday, wedding, anniversary, or just a Tuesday — every moment
          is worth celebrating with an extraordinary cake.
          Place your order today and let us handle the magic.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.06, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="group px-10 py-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold text-lg rounded-2xl shadow-cake hover:shadow-card-hover transition-all flex items-center justify-center gap-2"
          >
            Place an Order
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
          <motion.a
            href="tel:+919876543210"
            whileHover={{ scale: 1.06, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="px-10 py-4 glass-card border-2 border-rose-200 text-rose-600 font-semibold text-lg rounded-2xl hover:bg-rose-50 hover:border-rose-400 transition-all flex items-center justify-center gap-2"
          >
            <Phone size={18} />
            Call Us Now
          </motion.a>
        </motion.div>

        {/* Trust strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-6 mt-12 text-sm text-stone-400"
        >
          {["✅ Same-day delivery", "✅ 100% fresh", "✅ Customizable", "✅ FSSAI Certified"].map(t => (
            <span key={t} className="font-body">{t}</span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
