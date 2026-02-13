export function VideoBackground() {
  return (
    <div className="absolute top-0 left-0 w-full h-[100dvh] overflow-hidden z-0">
      {/* 
         UPDATED: Slight white blur overlay (Leve desfoque branco)
         - bg-white/10: Adds a milky/creamy tint
         - backdrop-blur-[2px]: Softens the video details slightly
         - mix-blend-mode: ensuring it blends nicely
      */}
      <div className="absolute inset-0 z-10 bg-black/30 backdrop-blur-[2px] pointer-events-none" />
      
      {/* Gradient Overlay for the "slowly changing colors" effect - Kept but made lighter */}
      <div className="absolute inset-0 z-20 mix-blend-overlay opacity-50 animate-gradient-xy bg-gradient-to-br from-primary/30 via-accent/10 to-white/20 pointer-events-none" />

      {/* 
         Video container:
         We use a scaling technique to ensure the video covers the area without black bars.
         pointer-events-none ensures it doesn't interfere with scrolling.
      */}
      <div className="relative w-full h-full pointer-events-none scale-150">
        <iframe 
          className="absolute top-1/2 left-1/2 w-[100vw] h-[100vh] min-w-[177.77vh] min-h-[56.25vw] -translate-x-1/2 -translate-y-1/2 object-cover opacity-90"
          src="https://www.youtube.com/embed/6jsK0BqMae8?autoplay=1&mute=1&controls=0&showinfo=0&rel=0&loop=1&playlist=6jsK0BqMae8&playsinline=1&modestbranding=1&iv_load_policy=3&disablekb=1&fs=0" 
          title="Background Video"
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </div>
  );
}