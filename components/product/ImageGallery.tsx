"use client";

import { useState } from "react";
import Image from "next/image";
import { imageUrl } from "@/lib/imageUrl";

interface SanityImage {
  _key?: string;
  asset?: {
    _ref: string;
    _type: string;
  };
}

interface ImageGalleryProps {
  images: SanityImage[];
  productName: string;
}

export default function ImageGallery({ images, productName }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const validImages = images.filter((img) => img?.asset?._ref);

  if (validImages.length === 0) {
    return (
      <div className="flex aspect-square w-full items-center justify-center rounded-3xl bg-sand text-sm text-ink-muted">
        No image available
      </div>
    );
  }

  const activeImage = validImages[activeIndex];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <div className="flex flex-col-reverse gap-3 md:flex-row">
      {/* Thumbnail strip */}
      {validImages.length > 1 && (
        <div className="flex gap-2 overflow-x-auto no-scrollbar md:w-20 md:shrink-0 md:flex-col md:overflow-visible">
          {validImages.map((img, i) => (
            <button
              key={img._key || i}
              onClick={() => setActiveIndex(i)}
              onMouseEnter={() => setActiveIndex(i)}
              aria-label={`Show image ${i + 1}`}
              aria-current={activeIndex === i}
              className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-white transition-all md:h-20 md:w-20 ${
                activeIndex === i
                  ? "border-brand"
                  : "border-line hover:border-line-strong"
              }`}
            >
              <Image
                src={imageUrl(img).width(64).height(64).url()}
                alt=""
                sizes="80px"
                fill
                className="object-contain p-1"
              />
            </button>
          ))}
        </div>
      )}

      {/* Main image with zoom */}
      <div
        className="relative aspect-square flex-1 cursor-zoom-in overflow-hidden rounded-3xl border border-line bg-white"
        onMouseEnter={() => setIsZoomed(true)}
        onMouseLeave={() => setIsZoomed(false)}
        onMouseMove={handleMouseMove}
      >
        <Image
          src={imageUrl(activeImage).width(600).height(600).url()}
          alt={`${productName} — image ${activeIndex + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 560px"
          className={`object-contain p-6 transition-transform duration-200 ${
            isZoomed ? "scale-150" : "scale-100"
          }`}
          style={
            isZoomed
              ? {
                  transformOrigin: `${mousePos.x}% ${mousePos.y}%`,
                }
              : undefined
          }
        />
      </div>
    </div>
  );
}
