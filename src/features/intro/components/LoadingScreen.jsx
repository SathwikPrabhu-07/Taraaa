import { motion, AnimatePresence } from 'motion/react';

/**
 * Full-screen branded loader with a progress bar. Fades out once `visible` is false.
 *
 * @param {{ progress: number, visible: boolean }} props progress is 0–1
 */
export default function LoadingScreen({ progress, visible }) {
  const pct = Math.round(progress * 100);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 bg-slate-950 flex flex-col items-center justify-center"
          style={{ zIndex: 100 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-12"
          >
            <div className="w-10 h-10 bg-rose-600 rounded-lg flex items-center justify-center font-bold text-lg text-white shadow-lg shadow-rose-600/30">
              T
            </div>
            <span className="font-serif text-2xl tracking-tight font-bold text-white uppercase">
              TARA
            </span>
          </motion.div>

          <div className="w-64 h-1.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-rose-600 to-rose-400 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            />
          </div>

          <p className="mt-4 text-sm text-white/40 font-mono">{pct}%</p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 text-white/20 text-xs uppercase tracking-[0.3em]"
          >
            Preparing your experience
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
