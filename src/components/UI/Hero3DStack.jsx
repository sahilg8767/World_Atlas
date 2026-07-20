import { useRef, useState, useEffect } from "react";

export const Hero3DStack = () => {
  const containerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: "1200px",
        width: "100%",
        height: "100%",
        minHeight: "300px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
      }}
    >
      {/* Glowing background orb */}
      <div
        style={{
          position: "absolute",
          width: "200px",
          height: "200px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(37,176,155,0.3) 0%, transparent 70%)",
          filter: "blur(40px)",
          transform: `translate(${mousePos.x * 30}px, ${mousePos.y * 30}px)`,
          transition: "transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)",
          animation: isVisible ? "heroOrbPulse 4s ease-in-out infinite" : "none",
        }}
      />

      {/* Stack of floating cards */}
      <div
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${-mousePos.y * 12}deg) rotateY(${mousePos.x * 12}deg)`,
          transition: "transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)",
          position: "relative",
          width: "280px",
          height: "280px",
        }}
      >
        {/* Card layers with staggered animation */}
        {[
          { color: "rgba(37,176,155,0.15)", z: -40, delay: 0 },
          { color: "rgba(37,176,155,0.25)", z: -20, delay: 0.15 },
          { color: "rgba(37,176,155,0.35)", z: 0, delay: 0.3 },
        ].map((layer, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "24px",
              border: "1px solid rgba(255,255,255,0.1)",
              background: `linear-gradient(135deg, ${layer.color}, rgba(255,255,255,0.05))`,
              backdropFilter: "blur(10px)",
              transform: `translateZ(${layer.z}px)`,
              transformStyle: "preserve-3d",
              animation: isVisible
                ? `heroCardFadeIn 0.8s cubic-bezier(0.16,1,0.3,1) ${layer.delay}s forwards, heroCardFloat 6s ease-in-out ${layer.delay}s infinite`
                : "none",
              opacity: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow:
                "0 20px 60px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)",
            }}
          >
            <div
              style={{
                transform: "translateZ(20px)",
                textAlign: "center",
                padding: "2rem",
              }}
            >
              {i === 2 && (
                <>
                  <div
                    style={{
                      fontSize: "4.8rem",
                      marginBottom: "0.8rem",
                      filter: "drop-shadow(0 0 20px rgba(37,176,155,0.3))",
                    }}
                  >
                    🌍
                  </div>
                  <p
                    style={{
                      fontSize: "1.2rem",
                      color: "rgba(255,255,255,0.7)",
                      fontWeight: 500,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                    }}
                  >
                    Explore the World
                  </p>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes heroCardFadeIn {
          from {
            opacity: 0;
            transform: scale(0.8) translateY(20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        @keyframes heroCardFloat {
          0%, 100% { transform: translateY(0px) translateZ(var(--z, 0px)); }
          50% { transform: translateY(-10px) translateZ(var(--z, 0px)); }
        }
        @keyframes heroOrbPulse {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }
      `}</style>
    </div>
  );
};