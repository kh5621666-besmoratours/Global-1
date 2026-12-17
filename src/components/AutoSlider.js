"use client";
import React, { useState, useEffect } from "react";

export function AutoSlider({ images, alt }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (!images || images.length <= 1) return;
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [images]);

  return (
    <div className="relative w-full h-64 md:h-80 overflow-hidden rounded-2xl border-2 border-besmora-gold shadow-md bg-besmora-beigeDark">
      {images.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={alt}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            i === idx ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}
