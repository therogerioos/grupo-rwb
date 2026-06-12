"use client";

import React from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

interface Look {
  id: string | number;
  imageUrl: string;
  title: string;
}

interface HeroCarouselProps {
  looks: Look[];
}

export function HeroCarousel({ looks }: HeroCarouselProps) {
  const [emblaRef] = useEmblaCarousel(
    { loop: true }, 
    [Autoplay({ delay: 4000, stopOnInteraction: false })]
  );

  if (!looks || looks.length === 0) {
    return (
      <div className="relative aspect-video flex items-center justify-center border border-dashed border-zinc-800 rounded-2xl bg-zinc-900/50">
        <p className="text-xs text-zinc-500">Nenhum slide para exibir</p>
      </div>
    );
  }

  return (
    <div className="relative w-full">
      {/* Container do Slider com Proporção Travada e Elegante */}
      <div 
        className="embla overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl transition-all duration-300 relative z-10 select-none group"
        ref={emblaRef}
      >
        <div className="embla__container flex">
          {looks.map((look) => (
            <div 
              key={look.id} 
              className="embla__slide relative flex-[0_0_100%] min-w-0 w-full aspect-video overflow-hidden"
            >
              <Image
                src={look.imageUrl}
                alt={look.title || "Slide da frota"}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-102"
                priority
              />
              
              {/* Gradiente de Profundidade Impeccable */}
              <div className="absolute inset-0 bg-linear-to-t from-zinc-950/80 via-zinc-950/20 to-transparent pointer-events-none" />
            </div>
          ))}
        </div>
      </div>

      {/* Brilho de Fundo Sutil (Glow Effect) */}
      <div className="absolute -inset-2 bg-linear-to-t from-rwb-red/30 to-rwb-green/30 rounded-3xl blur-xl opacity-40 pointer-events-none z-0 animate-pulse duration-6000" />
    </div>
  );
}