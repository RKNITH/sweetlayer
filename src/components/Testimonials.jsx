import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "../data/cakeData";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (!autoplay) return;
    const t = setInterval(() => setCurrent(c => (c + 1) % testimonials.length), 4500);
    return () => clearInterval(t);
  }, [autoplay]);

  const prev = () => { setCurrent(c => (c - 1 + testimonials.length) % testimonials.length); setAutoplay(false); };
  const next = () => { setCurrent(c => (c + 1) % testimonials.length); setAutoplay(false); };

  return (
    <section className="py-24 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #fdf4f7 0%, #fff1f2 50%, #f8f5ff 100%)" }}>
      <div className="absolute inset-0 pattern-dots opacity-15 pointer-events-none" />
      <div className="absolute top-0 left-0 w-64 h-64 blob bg-rose-200/30 blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-64 h-64 blob-2 bg-lavender-200/30 blur-2xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-accent text-2xl text-rose-400 mb-2"
          >
            Happy Moments
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl sm:text-5xl font-bold text-stone-800"
          >
            What Our <span className="text-gradient">Clients Say</span>
          </motion.h2>
        </div>

        {/* Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -60, scale: 0.96 }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
              className="glass-card rounded-3xl p-8 sm:p-12 shadow-cake mx-auto max-w-3xl"
            >
              {/* Quote icon */}
              <div className="w-12 h-12 bg-rose-100 rounded-2xl flex items-center justify-center mb-6">
                <Quote size={20} className="text-rose-500" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array(testimonials[current].rating).fill(0).map((_, i) => (
                  <Star key={i} size={18} fill="#f59e0b" className="text-amber-400" />
                ))}
              </div>

              {/* Review */}
              <p className="font-body text-lg sm:text-xl text-stone-700 leading-relaxed mb-8 italic">
                "{testimonials[current].review}"
              </p>

              {/* Author */}
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 ${testimonials[current].avatarBg} rounded-2xl flex items-center justify-center font-bold text-stone-700 text-sm`}>
                    {testimonials[current].avatar}
                  </div>
                  <div>
                    <div className="font-display font-bold text-stone-800">{testimonials[current].name}</div>
                    <div className="text-sm text-stone-500">{testimonials[current].role}</div>
                  </div>
                </div>
                <div className="bg-rose-50 border border-rose-100 rounded-xl px-4 py-2 text-xs text-rose-600 font-medium">
                  🎂 {testimonials[current].cake}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 glass-card rounded-xl flex items-center justify-center text-stone-500 hover:text-rose-500 hover:border-rose-200 border border-transparent transition-all shadow-soft"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setCurrent(i); setAutoplay(false); }}
                  className={`rounded-full transition-all duration-300 ${
                    i === current ? "w-6 h-2.5 bg-rose-500" : "w-2.5 h-2.5 bg-rose-200 hover:bg-rose-300"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 glass-card rounded-xl flex items-center justify-center text-stone-500 hover:text-rose-500 hover:border-rose-200 border border-transparent transition-all shadow-soft"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-6 mt-14"
        >
          {[
            { icon: "⭐", label: "4.9/5 Rating", sub: "on Google" },
            { icon: "🏆", label: "Best Bakery 2024", sub: "Patna Food Awards" },
            { icon: "💝", label: "10,000+", sub: "Happy Customers" },
            { icon: "🍰", label: "500+ Designs", sub: "In our portfolio" },
          ].map((badge) => (
            <div key={badge.label} className="flex items-center gap-3 glass-card rounded-2xl px-5 py-3 shadow-soft">
              <span className="text-2xl">{badge.icon}</span>
              <div>
                <div className="font-display font-bold text-stone-800 text-sm">{badge.label}</div>
                <div className="text-xs text-stone-500">{badge.sub}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
