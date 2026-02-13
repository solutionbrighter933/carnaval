export function VideoBackground() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
      {/* 
         The scale-[1.5] is to zoom in slightly to hide potential black bars or controls.
         The overlay ensures text readability.
      */}
      <div className="absolute inset-0 w-full h-full bg-black/20 z-10" />
      
      {/* Gradient Overlay for the "slowly changing colors" effect */}
      <div className="absolute inset-0 z-20 mix-blend-overlay opacity-60 animate-gradient-xy bg-gradient-to-br from-primary/40 via-accent/20 to-secondary/40" />

      <iframe 
        className="w-[300%] h-[300%] -ml-[100%] -mt-[100%] min-w-full min-h-full object-cover opacity-80"
        src="https://www.youtube.com/embed/6jsK0BqMae8?autoplay=1&mute=1&controls=0&showinfo=0&rel=0&loop=1&playlist=6jsK0BqMae8&playsinline=1&modestbranding=1&iv_load_policy=3" 
        title="Background Video"
        frameBorder="0" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
}