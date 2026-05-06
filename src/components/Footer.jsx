import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Heart, Share2, Globe, AtSign, PlayCircle } from "lucide-react";

const footerLinks = {
  "Quick Links": ["Home", "Our Cakes", "Custom Orders", "Pricing", "Gallery", "Blog"],
  "Categories": ["Birthday Cakes", "Wedding Cakes", "Cupcakes", "Personalized Cakes", "Seasonal Specials", "Corporate Orders"],
  "Support": ["Track Order", "FAQs", "Return Policy", "Privacy Policy", "Terms & Conditions", "Careers"],
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(""); }
  };

  return (
    <footer id="contact" className="bg-stone-900 text-stone-300 relative overflow-hidden">
      {/* Top wave */}
      <div className="relative">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full text-cream-50">
          <path d="M0 60L1440 60L1440 0C1200 50 960 60 720 40C480 20 240 0 0 30L0 60Z" fill="currentColor" />
        </svg>
      </div>

      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-80 h-80 blob bg-rose-900/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 blob-2 bg-violet-900/20 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-12 border-b border-stone-800">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center text-xl shadow-cake">
                🎂
              </div>
              <div>
                <span className="font-display text-xl font-bold text-white">Sweet</span>
                <span className="font-accent text-xl text-rose-400">Layers</span>
              </div>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed mb-6 max-w-xs">
              Patna's finest artisan cake studio. We craft extraordinary cakes for life's most precious moments — baked fresh with love, every single day.
            </p>

            {/* Contact info */}
            <div className="space-y-3 mb-6">
              {[
                { icon: Phone, text: "+91 98765 43210" },
                { icon: Mail, text: "hello@sweetlayers.in" },
                { icon: MapPin, text: "Boring Road, Patna, Bihar 800001" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-sm text-stone-400">
                  <Icon size={14} className="text-rose-400 flex-shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="flex gap-3">
              {[
                { icon: AtSign, color: "hover:bg-pink-600", label: "Instagram" },
                { icon: Globe, color: "hover:bg-blue-600", label: "Facebook" },
                { icon: Share2, color: "hover:bg-sky-500", label: "Twitter" },
                { icon: PlayCircle, color: "hover:bg-red-600", label: "YouTube" },
              ].map(({ icon: Icon, color, label }, i) => (
                <a
                  key={i}
                  href="#"
                  className={`w-9 h-9 bg-stone-800 ${color} rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 text-stone-400 hover:text-white`}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-bold text-white mb-5 text-sm uppercase tracking-wide">{title}</h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link}>
                    <a href="#" className="text-stone-400 text-sm hover:text-rose-400 transition-colors hover:translate-x-1 inline-block transition-transform duration-200">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="py-10 border-b border-stone-800">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h4 className="font-display font-bold text-white text-lg mb-1">🍰 Get Sweet Deals in Your Inbox</h4>
              <p className="text-stone-400 text-sm">Subscribe for exclusive offers, new arrivals & baking inspiration.</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex gap-2 w-full sm:w-auto min-w-[300px]">
              {subscribed ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex items-center gap-2 px-5 py-3 bg-emerald-900/50 border border-emerald-700 rounded-xl text-emerald-400 text-sm font-medium w-full justify-center"
                >
                  ✅ You're subscribed! Thank you!
                </motion.div>
              ) : (
                <>
                  <div className="flex-1 flex items-center gap-2 bg-stone-800 border border-stone-700 rounded-xl px-4 py-3 focus-within:border-rose-500 transition-colors">
                    <Mail size={15} className="text-stone-500 flex-shrink-0" />
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="bg-transparent text-sm text-stone-300 placeholder-stone-500 outline-none flex-1"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-xl hover:shadow-cake transition-all flex items-center gap-1.5 text-sm font-medium"
                  >
                    <Send size={14} /> Subscribe
                  </button>
                </>
              )}
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div>© 2025 Sweet Layers. All rights reserved.</div>
          <div className="flex items-center gap-1">
            Made with <Heart size={11} className="text-rose-500 mx-0.5" fill="currentColor" /> in Patna, Bihar
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-rose-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-rose-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-rose-400 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
