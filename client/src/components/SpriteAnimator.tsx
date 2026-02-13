import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface SpriteAnimatorProps {
  spriteSheet: string;
  frames: number;
  fps?: number;
  width: number; // Single frame width (aspect ratio based)
  height: number;
  className?: string;
  scale?: number;
}

export function SpriteAnimator({ 
  spriteSheet, 
  frames, 
  fps = 10, 
  className = "",
}: SpriteAnimatorProps) {
  // We use CSS animation for the sprite sheet
  // background-position steps(frames)
  
  return (
    <div 
      className={`overflow-hidden ${className}`}
      style={{
        backgroundImage: `url(${spriteSheet})`,
        backgroundSize: `${frames * 100}% 100%`,
        backgroundRepeat: 'no-repeat',
        animation: `sprite-play ${frames / fps}s steps(${frames}) infinite`
      }}
    />
  );
}
