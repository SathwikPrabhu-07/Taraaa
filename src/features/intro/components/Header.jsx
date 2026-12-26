/**
 * Fixed glassmorphism TARA header; slides away when `visible` is false.
 */
export default function Header({ visible = true }) {
  return (
    <header
      className="fixed top-0 left-0 right-0 py-3 px-6 md:px-12 flex items-center justify-center transition-all duration-500"
      style={{
        zIndex: 50,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(-100%)',
        background: 'rgba(15, 23, 42, 0.6)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 bg-rose-600 rounded flex items-center justify-center font-bold text-sm text-white">
          T
        </div>
        <span className="font-serif text-lg tracking-tight font-bold text-white uppercase">
          TARA
        </span>
      </div>
    </header>
  );
}
