import { useNavigate } from 'react-router-dom';
import NearbyMap from '../components/NearbyMap';

export default function NearbyPage() {
  const navigate = useNavigate();

  // When user clicks "Ask Tara" on a place, route to the chat page
  // and carry a pre-filled message via location state
  const handleTaraMessage = (message) => {
    navigate('/chat', { state: { prefillMessage: message } });
  };

  return (
    <div
      className="min-h-screen pt-24 pb-20 px-4"
      style={{
        background: `
          radial-gradient(ellipse 60% 50% at 80% 20%, rgba(222,49,99,0.06) 0%, transparent 60%),
          radial-gradient(ellipse 50% 60% at 10% 80%, rgba(246,166,178,0.08) 0%, transparent 55%),
          var(--color-bg)
        `,
      }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Page header */}
        <div className="mb-8 anim-1">
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{
              background: 'rgba(222,49,99,0.08)',
              color: 'var(--color-primary)',
              fontFamily: "'Manrope', sans-serif",
            }}
          >
            🗺️ Community Resources
          </div>
          <h1
            className="text-3xl md:text-4xl mb-3"
            style={{
              fontFamily: "'Fraunces', serif",
              fontWeight: 700,
              color: 'var(--color-navy)',
            }}
          >
            Nearby Support Centers
          </h1>
          <p
            className="text-base max-w-lg"
            style={{
              color: 'var(--color-muted)',
              fontFamily: "'Manrope', sans-serif",
            }}
          >
            Discover banks, government offices, post offices, and community centers
            close to you. Tap any place and Tara will guide you on how to use it.
          </p>
        </div>

        {/* Map component */}
        <div className="anim-2">
          <NearbyMap onTaraMessage={handleTaraMessage} />
        </div>
      </div>
    </div>
  );
}
