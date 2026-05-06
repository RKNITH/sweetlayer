import { motion } from "framer-motion";
import { ChevronDown, Sparkles, Star } from "lucide-react";

const floatingCakes = [
  { emoji: "🎂", size: "text-6xl", delay: 0, x: "10%", top: "20%" },
  { emoji: "🧁", size: "text-5xl", delay: 1.5, x: "85%", top: "15%" },
  { emoji: "🍰", size: "text-4xl", delay: 0.8, x: "75%", top: "65%" },
  { emoji: "🍓", size: "text-3xl", delay: 2, x: "5%", top: "70%" },
  { emoji: "🌸", size: "text-4xl", delay: 0.5, x: "90%", top: "40%" },
  { emoji: "💫", size: "text-3xl", delay: 1.2, x: "15%", top: "50%" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-gradient pt-20"
    >
      {/* Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="blob absolute w-[500px] h-[500px] bg-rose-200/40 -top-20 -left-20 animate-float-slow" />
        <div className="blob-2 absolute w-[400px] h-[400px] bg-lavender-200/30 -bottom-20 -right-20 animate-float-delay" />
        <div className="blob absolute w-[300px] h-[300px] bg-amber-100/50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="pattern-dots absolute inset-0 opacity-30" />
      </div>

      {/* Floating emojis */}
      {floatingCakes.map((item, i) => (
        <motion.div
          key={i}
          className={`absolute ${item.size} select-none pointer-events-none`}
          style={{ left: item.x, top: item.top }}
          animate={{ y: [0, -18, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 5 + i, delay: item.delay, repeat: Infinity, ease: "easeInOut" }}
        >
          {item.emoji}
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full text-rose-600 text-sm font-medium mb-6 shadow-soft"
        >
          <Sparkles size={14} className="text-amber-400" />
          Patna's Most Beloved Cake Studio
          <Sparkles size={14} className="text-amber-400" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-4"
        >
          <span className="block text-stone-800">Cakes That</span>
          <span className="block text-gradient">Tell Your</span>
          <span className="block text-stone-800">Story</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="font-body text-lg sm:text-xl text-stone-500 max-w-xl mb-3 leading-relaxed"
        >
          Handcrafted with love, baked to perfection. Every layer tells a story — yours.
        </motion.p>

        {/* Accent script line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="font-accent text-2xl text-rose-400 mb-10"
        >
          "Because every celebration deserves extraordinary..."
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-col sm:flex-row gap-4 mb-14"
        >
          <motion.a
            href="#cakes"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 text-white font-semibold text-base rounded-2xl shadow-cake hover:shadow-card-hover transition-all duration-300 flex items-center justify-center gap-2"
          >
            🛍️ Order Now
          </motion.a>
          <motion.a
            href="#custom"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 glass-card text-rose-600 font-semibold text-base rounded-2xl border-2 border-rose-200 hover:border-rose-400 hover:bg-rose-50 transition-all duration-300 flex items-center justify-center gap-2"
          >
            ✨ Customize Cake
          </motion.a>
        </motion.div>

        {/* Hero Cake Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.4, type: "spring", stiffness: 100 }}
          className="relative w-full max-w-2xl"
        >
          {/* Main cake display */}
          <div className="relative mx-auto w-64 h-64 sm:w-80 sm:h-80">
            {/* Outer glow ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-rose-300 to-pink-200 blur-3xl opacity-60 animate-float" />
            {/* Inner circle */}
            <div className="absolute inset-4 rounded-full bg-gradient-to-br from-rose-100 to-cream-100 shadow-cake" />
            {/* Cake emoji */}
            <motion.div
              animate={{ y: [0, -12, 0], rotate: [0, 3, -3, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 flex items-center justify-center text-[120px] sm:text-[150px] select-none"
            >
              🎂
            </motion.div>

            {/* Orbiting badges */}
            {[
              { emoji: "⭐", angle: 30, color: "bg-amber-100", text: "5.0 Rating" },
              { emoji: "🏆", angle: 150, color: "bg-rose-100", text: "Award Winning" },
              { emoji: "💝", angle: 270, color: "bg-lavender-100", text: "Made with Love" },
            ].map((badge, i) => {
              const rad = (badge.angle * Math.PI) / 180;
              const r = 135;
              const x = 50 + (r / 160) * 45 * Math.cos(rad);
              const y = 50 + (r / 160) * 45 * Math.sin(rad);
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + i * 0.2, type: "spring" }}
                  className={`absolute ${badge.color} glass-card rounded-2xl px-3 py-1.5 flex items-center gap-1.5 shadow-soft text-xs font-medium text-stone-700 whitespace-nowrap`}
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <span>{badge.emoji}</span>
                  {badge.text}
                </motion.div>
              );
            })}
          </div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="mt-8 flex justify-center gap-8 sm:gap-16"
          >
            {[
              { num: "10K+", label: "Happy Clients" },
              { num: "500+", label: "Cake Designs" },
              { num: "4.9", label: "Star Rating" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-2xl sm:text-3xl font-bold text-gradient">{stat.num}</div>
                <div className="text-xs sm:text-sm text-stone-500 font-body">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-12 flex flex-col items-center gap-1 text-stone-400"
        >
          <span className="text-xs font-body uppercase tracking-widest">Scroll to explore</span>
          <ChevronDown size={18} />
        </motion.div>
      </div>
    </section>
  );
}
