import { motion } from 'motion/react';

/**
 * Final intro screen: "payment done" confirmation card.
 * The clickable "Get Started" CTA is rendered by IntroPage on top of this card.
 */
export default function FinalOverlay({ visible }) {
  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center"
      style={{ zIndex: 20 }}
    >
      {/* Gradient scrim */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"
      />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 text-center px-6"
      >
        {/* Thought bubble */}
        <div className="inline-block bg-white/95 backdrop-blur-md rounded-3xl px-10 py-8 shadow-2xl shadow-black/20 border border-white/20">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6, type: 'spring', stiffness: 200 }}
            className="mx-auto w-16 h-16 rounded-full bg-emerald-500 flex items-center justify-center mb-5"
          >
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={3}
            >
              <motion.path
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.4, delay: 0.9 }}
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </motion.div>

          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 font-serif mb-2">
            Payment done with TARA
          </h2>
          <p className="text-slate-500 text-base md:text-lg mb-8">
            Your first digital transaction, made simple.
          </p>

          {/* Visual CTA (the clickable one is layered on top by IntroPage) */}
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(225, 29, 72, 0.3)' }}
            whileTap={{ scale: 0.97 }}
            className="bg-gradient-to-r from-rose-600 to-rose-500 text-white font-semibold text-lg px-10 py-4 rounded-full shadow-lg shadow-rose-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-rose-500/40 cursor-pointer"
          >
            Get Started
          </motion.button>
        </div>

        {/* Thought bubble tail */}
        <div className="flex justify-center mt-2 gap-2">
          <div className="w-4 h-4 bg-white/90 rounded-full shadow-lg" />
          <div className="w-2.5 h-2.5 bg-white/80 rounded-full shadow-md mt-2" />
          <div className="w-1.5 h-1.5 bg-white/70 rounded-full shadow-sm mt-3" />
        </div>
      </motion.div>
    </div>
  );
}
