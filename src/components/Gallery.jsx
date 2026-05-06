import { useState } from "react";
import { motion } from "framer-motion";
import { Eye } from "lucide-react";
import { galleryItems } from "../data/cakeData";

export default function Gallery() {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pattern-dots opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-accent text-2xl text-rose-400 mb-2"
          >
            Visual Delights
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl sm:text-5xl font-bold text-stone-800 mb-4"
          >
            Our <span className="text-gradient">Portfolio</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-stone-500 max-w-md mx-auto"
          >
            Every cake in our gallery is a testament to artistry, passion, and obsessive attention to detail.
          </motion.p>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.4 }}
              onHoverStart={() => setHoveredId(item.id)}
              onHoverEnd={() => setHoveredId(null)}
              className={`relative overflow-hidden rounded-2xl cursor-pointer group ${
                i === 0 || i === 5 ? "row-span-1 sm:row-span-2" : ""
              }`}
              style={{
                height: i === 0 || i === 5 ? "280px" : "200px",
              }}
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.bg} transition-transform duration-500 group-hover:scale-110`} />
              
              {/* Pattern */}
              <div className="absolute inset-0 pattern-dots opacity-20" />

              {/* Emoji */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center text-7xl select-none"
                animate={hoveredId === item.id ? { scale: 1.2, rotate: 10 } : { scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {item.emoji}
              </motion.div>

              {/* Overlay on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent flex flex-col items-center justify-end p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredId === item.id ? 1 : 0 }}
                transition={{ duration: 0.25 }}
              >
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mb-2">
                  <Eye size={14} className="text-white" />
                </div>
                <div className="text-white text-sm font-semibold text-center">{item.label}</div>
                <div className="text-white/70 text-xs mt-0.5">{item.category}</div>
              </motion.div>

              {/* Category pill */}
              <div className="absolute top-3 left-3 bg-white/70 backdrop-blur-sm rounded-full px-2.5 py-0.5 text-xs font-medium text-stone-700">
                {item.category}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <p className="text-stone-500 text-sm mb-4">Want to see more? Follow us on Instagram</p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-rose-400 to-pink-400 text-white text-sm font-semibold rounded-xl shadow-cake"
          >
            📸 @sweetlayers.in
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
