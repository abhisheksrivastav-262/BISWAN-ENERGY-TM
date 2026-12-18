"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  { src: "/assets/home/hero-station.jpg", alt: "BISWAN ENERGY™ integrated highway retail outlet", title: "Integrated RO Format", detail: "BS-VI • CNG • EV • Retail" },
  { src: "/assets/home/powering-progress.jpg", alt: "BISWAN ENERGY™ powering progress", title: "Powering Progress", detail: "Energy for a connected future" },
  { src: "/assets/home/scale-model-overview.jpg", alt: "BISWAN ENERGY™ retail outlet scale model", title: "Designed for Growth", detail: "Modern retail outlet network" },
  { src: "/assets/retail-network/station-aerial.jpg", alt: "Aerial view of a retail fuel station", title: "Retail Network", detail: "Built around customer needs" },
  { src: "/assets/fuels/fuel-dispensers.jpg", alt: "Fuel dispensers at an energy retail outlet", title: "Quality Fuels", detail: "Reliable fueling experience" },
  { src: "/assets/fuels/storage-tankers.jpg", alt: "Fuel storage and tanker operations", title: "Fuel Operations", detail: "Safety-minded infrastructure" },
  { src: "/assets/fuels/ev-charging.jpg", alt: "Electric vehicle charging facility", title: "Electric Mobility", detail: "Preparing for evolving mobility" },
  { src: "/assets/fuels/mini-restaurant.jpg", alt: "Restaurant facility at a retail outlet", title: "More at Every Stop", detail: "Convenience and refreshment" },
];

export default function HomeHeroGallery() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 4500);
    return () => window.clearInterval(timer);
  }, []);

  const move = (direction: number) => setActive((current) => (current + direction + slides.length) % slides.length);

  return (
    <div className="bg-white/10 backdrop-blur-xs border border-white/20 rounded-md p-2.5 shadow-2xl">
      <div className="relative overflow-hidden rounded">
        {slides.map((slide, index) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            aria-hidden={index !== active}
            className={`absolute inset-0 w-full h-64 sm:h-72 lg:h-80 object-cover transition-opacity duration-700 ${index === active ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <div className="h-64 sm:h-72 lg:h-80" />
        <button type="button" onClick={() => move(-1)} aria-label="Previous image" className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-[#0B2545]/75 text-white p-2 hover:bg-[#0B2545] transition-colors"><ChevronLeft className="w-5 h-5" /></button>
        <button type="button" onClick={() => move(1)} aria-label="Next image" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-[#0B2545]/75 text-white p-2 hover:bg-[#0B2545] transition-colors"><ChevronRight className="w-5 h-5" /></button>
      </div>
      <div className="pt-2.5 px-2 pb-1 flex items-center justify-between gap-3 text-xs text-slate-200">
        <span className="font-semibold text-[#E5AC35]">{slides[active].title}</span>
        <span>{slides[active].detail}</span>
      </div>
      <div className="flex justify-center gap-1.5 pt-1" aria-label="Choose gallery image">
        {slides.map((slide, index) => <button key={slide.src} type="button" onClick={() => setActive(index)} aria-label={`Show image ${index + 1}: ${slide.title}`} aria-current={index === active} className={`h-1.5 rounded-full transition-all ${index === active ? "w-6 bg-[#E5AC35]" : "w-1.5 bg-white/50 hover:bg-white"}`} />)}
      </div>
    </div>
  );
}
