import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { customSteps } from "../data/cakeData";

const extras = ["Photo cakes", "Fondant sculptures", "Multi-tier", "Dietary options", "Vegan & Eggless", "Gluten-free"];

export default function CustomOrders() {
  return (
    <section id="custom" className="py-24 bg-cream-50 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pattern-dots opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-rose-100/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="font-accent text-2xl text-rose-400 mb-2"
            >
              Dream It, We'll Bake It
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-4xl sm:text-5xl font-bold text-stone-800 mb-5 leading-tight"
            >
              Your <span className="text-gradient">Perfect Cake</span>,<br />
              Built by You
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-stone-500 text-base leading-relaxed mb-8 max-w-lg"
            >
              Our custom cake builder lets you personalize every delicious detail — from the sponge
              flavor to the final frosting swirl. Share your vision and our pastry artists will
              craft a one-of-a-kind cake exclusively for you.
            </motion.p>

            {/* Step-by-step */}
            <div className="space-y-5 mb-10">
              {customSteps.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 group"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-100 to-pink-50 flex items-center justify-center text-xl shadow-soft group-hover:shadow-cake transition-shadow">
                    {step.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-xs font-bold text-rose-400 font-body">{step.step}</span>
                      <h4 className="font-display font-bold text-stone-800">{step.title}</h4>
                    </div>
                    <p className="text-sm text-stone-500 leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, x: 4 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold rounded-2xl shadow-cake hover:shadow-card-hover transition-shadow group"
            >
              Start Customizing
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </div>

          {/* Right visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, type: "spring" }}
            className="relative"
          >
            {/* Main card */}
            <div className="relative glass-card rounded-3xl p-8 shadow-cake overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-rose-200 to-pink-100 rounded-bl-[80px] opacity-50" />
              
              <div className="text-center mb-6 relative z-10">
                <motion.div
                  animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="text-9xl mb-3"
                >
                  🎨
                </motion.div>
                <h3 className="font-display text-xl font-bold text-stone-800">Build Your Dream Cake</h3>
                <p className="text-sm text-stone-500 mt-1">Infinite combinations await</p>
              </div>

              {/* Options preview */}
              <div className="space-y-3 relative z-10">
                {[
                  { label: "Flavor", value: "Red Velvet", color: "bg-rose-100" },
                  { label: "Frosting", value: "Cream Cheese", color: "bg-amber-50" },
                  { label: "Tiers", value: "3 layers", color: "bg-lavender-100" },
                  { label: "Topper", value: "Custom Name + Photo", color: "bg-emerald-50" },
                ].map((opt, i) => (
                  <div key={i} className={`flex items-center justify-between px-4 py-2.5 ${opt.color} rounded-xl`}>
                    <span className="text-sm text-stone-500 font-body">{opt.label}</span>
                    <span className="text-sm font-semibold text-stone-700">{opt.value}</span>
                  </div>
                ))}
              </div>

              {/* Price estimate */}
              <div className="mt-6 pt-4 border-t border-rose-100 flex items-center justify-between relative z-10">
                <span className="text-sm text-stone-500">Estimated Price</span>
                <span className="font-display text-2xl font-bold text-rose-500">₹3,400</span>
              </div>
            </div>

            {/* Floating tags */}
            <div className="flex flex-wrap gap-2 mt-5 justify-center">
              {extras.map((e, i) => (
                <motion.span
                  key={e}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.06 }}
                  className="inline-flex items-center gap-1 px-3 py-1 glass-card rounded-full text-xs font-medium text-stone-600 border border-rose-100"
                >
                  <Check size={10} className="text-rose-400" />
                  {e}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
