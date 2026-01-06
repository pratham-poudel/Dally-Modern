export function NoiseOverlay() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[100] mix-blend-overlay opacity-[0.03]">
      <svg className="w-full h-full">
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>
    </div>
  );
}
