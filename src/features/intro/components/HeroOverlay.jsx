/**
 * Hero headline overlay. Fades out and drifts upward as the user scrolls.
 *
 * @param {{ opacity: number }} props 0–1 visibility of the hero text
 */
export default function HeroOverlay({ opacity }) {
  if (opacity <= 0) return null;

  const translateY = (1 - opacity) * -40;

  return (
    <div
      className="fixed inset-0 flex items-center justify-start px-8 md:px-16 lg:px-24"
      style={{
        zIndex: 10,
        opacity,
        transform: `translateY(${translateY}px)`,
        pointerEvents: opacity < 0.1 ? 'none' : 'auto',
        willChange: 'opacity, transform',
      }}
    >
      <div className="max-w-xl">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight drop-shadow-2xl">
          Digital skills for{' '}
          <br />
          <span className="italic text-rose-300 font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl">
            every woman
          </span>
          <br />
          entrepreneur
        </h1>
        <p className="mt-6 text-lg md:text-xl text-white/80 max-w-md drop-shadow-lg font-light">
          Learn UPI payments, digital safety, and online business — powered by voice, designed for you.
        </p>
      </div>
    </div>
  );
}
