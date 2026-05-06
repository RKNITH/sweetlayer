import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Heart, Star, ArrowRight } from "lucide-react";
import { cakes } from "../data/cakeData";

const categories = ["All", "Birthday Cakes", "Wedding Cakes", "Cupcakes", "Personalized"];

function CakeCard({ cake, index }) {
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative glass-card rounded-3xl overflow-hidden hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2"
    >
      {/* Card image area */}
      <div className={`relative h-52 bg-gradient-to-br ${cake.color} flex items-center justify-center overflow-hidden`}>
        {/* Background pattern */}
        <div className="absolute inset-0 pattern-dots opacity-20" />
        {/* Emoji */}
        <motion.div
          className="text-8xl select-none z-10 relative"
          whileHover={{ scale: 1.15, rotate: 5 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          {cake.emoji}
        </motion.div>
        {/* Badge */}
        <div className={`absolute top-3 left-3 ${cake.badgeColor} text-white text-xs font-semibold px-3 py-1 rounded-full shadow-sm`}>
          {cake.badge}
        </div>
        {/* Like button */}
        <button
          onClick={() => setLiked(!liked)}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
            liked ? "bg-rose-500 text-white scale-110" : "bg-white/70 text-stone-400 hover:text-rose-500"
          }`}
        >
          <Heart size={14} fill={liked ? "currentColor" : "none"} />
        </button>
      </div>

      {/* Card content */}
      <div className="p-5">
        <div className="text-xs font-medium text-rose-400 uppercase tracking-wide mb-1">{cake.category}</div>
        <h3 className="font-display text-lg font-bold text-stone-800 mb-2">{cake.name}</h3>
        <p className="text-sm text-stone-500 leading-relaxed mb-4 line-clamp-2">{cake.description}</p>
        {/* Stars */}
        <div className="flex items-center gap-1 mb-4">
          {Array(5).fill(0).map((_, i) => (
            <Star key={i} size={12} fill="#f59e0b" className="text-amber-400" />
          ))}
          <span className="text-xs text-stone-400 ml-1">(4.9)</span>
        </div>
        {/* Price + CTA */}
        <div className="flex items-center justify-between">
          <div>
            <span className="font-display text-xl font-bold text-stone-800">₹{cake.price.toLocaleString()}</span>
            <span className="text-xs text-stone-400 ml-1">{cake.category === "Cupcakes" ? "/dozen" : ""}</span>
          </div>
          <motion.button
            onClick={handleAdd}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
              added
                ? "bg-emerald-500 text-white"
                : "bg-rose-500 hover:bg-rose-600 text-white shadow-cake"
            }`}
          >
            <ShoppingCart size={14} />
            {added ? "Added!" : "Add"}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturedCakes() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? cakes
    : cakes.filter(c => c.category === activeCategory);

  return (
    <section id="cakes" className="py-24 bg-section-soft relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-rose-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-lavender-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-accent text-2xl text-rose-400 mb-2"
          >
            Our Collection
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl sm:text-5xl font-bold text-stone-800 mb-4"
          >
            Featured <span className="text-gradient">Cakes</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-stone-500 max-w-lg mx-auto text-base leading-relaxed"
          >
            From birthdays to weddings, every occasion calls for something extraordinary.
            Browse our handcrafted masterpieces.
          </motion.p>
        </div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-rose-500 text-white shadow-cake"
                  : "glass-card text-stone-600 hover:text-rose-500 hover:bg-rose-50 border border-rose-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((cake, i) => (
              <CakeCard key={cake.id} cake={cake} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.a
            href="#custom"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-rose-300 text-rose-600 font-semibold rounded-2xl hover:bg-rose-50 transition-all group"
          >
            View Full Menu
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
