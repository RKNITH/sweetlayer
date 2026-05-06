import { motion } from "framer-motion";
import { Leaf, Award, Palette, Truck, ShieldCheck, Heart } from "lucide-react";
import { features } from "../data/cakeData";

const iconMap = { Leaf, Award, Palette, Truck, ShieldCheck, Heart };

export default function WhyChooseUs() {
  return (
    <section id="about" className="py-24 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #fff1f2 0%, #fdf4f7 50%, #f8f5ff 100%)" }}>
      {/* Decorative blobs */}
      <div className="absolute -top-40 -right-40 w-96 h-96 blob bg-rose-200/30 blur-2xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 blob-2 bg-lavender-200/20 blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-accent text-2xl text-rose-400 mb-2"
          >
            Our Promise
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl sm:text-5xl font-bold text-stone-800 mb-4"
          >
            Why Choose <span className="text-gradient">Sweet Layers?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-stone-500 max-w-md mx-auto"
          >
            We don't just bake cakes. We craft experiences, memories, and moments of pure joy.
          </motion.p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = iconMap[feature.icon];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="glass-card rounded-3xl p-7 hover:shadow-card-hover transition-all duration-400 group"
              >
                {/* Icon */}
                <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  {Icon && <Icon size={26} />}
                </div>
                <h3 className="font-display text-lg font-bold text-stone-800 mb-3">{feature.title}</h3>
                <p className="text-sm text-stone-500 leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 relative overflow-hidden rounded-3xl bg-gradient-to-r from-rose-500 via-pink-500 to-violet-500 p-8 sm:p-12 text-white text-center"
        >
          {/* Pattern overlay */}
          <div className="absolute inset-0 pattern-dots opacity-10" />
          <div className="relative z-10">
            <div className="font-accent text-3xl mb-2">Over 10,000 smiles delivered 🎂</div>
            <p className="text-white/80 text-base max-w-lg mx-auto">
              Join thousands of happy families who trust Sweet Layers for their most precious celebrations.
            </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="mt-6 inline-block px-8 py-3.5 bg-white text-rose-600 font-bold rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
            >
              Start Your Order
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
