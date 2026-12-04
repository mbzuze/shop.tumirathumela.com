"use client";

import { HeroBanner } from "@/lib/cms-types";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Pause, Play } from "lucide-react";
import { imageUrl } from "@/lib/imageUrl";
import { cn } from "@/lib/utils";

interface HeroCarouselProps {
  banners: HeroBanner[];
}

/** Shown when the CMS has no active banners, so the homepage never opens blank. */
function BrandHero() {
  return (
    <div data-surface="dark" className="relative isolate overflow-hidden rounded-3xl bg-brand-ink px-6 py-10 text-white sm:px-10 sm:py-14 lg:min-h-[380px]">
      <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold ring-1 ring-white/15">
        <span aria-hidden>🇿🇦</span> Mzansi
        <span className="route-line w-6 text-sun" aria-hidden />
        <span aria-hidden>🇿🇼</span> Zimbabwe
      </p>
      <h1 className="max-w-xl font-display text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
        Shop here. <span className="text-sun">Deliver there.</span>
      </h1>
      <p className="mt-4 max-w-md text-base text-white/80 sm:text-lg">
        Everyday essentials, electronics and gifts, delivered to your door or to family across the border.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/deals"
          className="inline-flex h-12 items-center gap-2 rounded-full bg-clay px-6 font-semibold text-white shadow-card hover:bg-clay-hover"
        >
          Shop today&apos;s deals <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
        <Link
          href="/best-sellers"
          className="inline-flex h-12 items-center rounded-full bg-white/10 px-6 font-semibold ring-1 ring-white/25 hover:bg-white/15"
        >
          Browse best sellers
        </Link>
      </div>
      {/* Decorative route arc */}
      <svg
        aria-hidden
        viewBox="0 0 400 300"
        className="pointer-events-none absolute -right-10 bottom-0 -z-10 hidden h-[110%] text-white/15 md:block"
      >
        <path d="M20 280 C 120 60, 260 40, 380 90" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="10 12" strokeLinecap="round" />
        <circle cx="20" cy="280" r="10" fill="#F2B33D" opacity="0.9" />
        <circle cx="380" cy="90" r="10" fill="none" stroke="#F2B33D" strokeWidth="3" opacity="0.9" />
      </svg>
    </div>
  );
}

export default function HeroCarousel({ banners }: HeroCarouselProps) {
  const autoplayRef = useRef(Autoplay({ delay: 7000, stopOnInteraction: true, playOnInit: false }));
  const [playing, setPlaying] = useState(false);
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setSelected(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    // Respect reduced-motion: only auto-advance when the user hasn't opted out.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce && banners.length > 1) {
      autoplayRef.current.play();
      setPlaying(true);
    }
    const onStop = () => setPlaying(false);
    api.on("autoplay:stop" as never, onStop);
    return () => {
      api.off("select", onSelect);
      api.off("autoplay:stop" as never, onStop);
    };
  }, [api, banners.length]);

  const togglePlay = () => {
    if (playing) {
      autoplayRef.current.stop();
      setPlaying(false);
    } else {
      autoplayRef.current.play();
      setPlaying(true);
    }
  };

  if (!banners || banners.length === 0) return <BrandHero />;

  return (
    <section aria-roledescription="carousel" aria-label="Featured promotions" className="relative min-w-0">
      <Carousel
        setApi={setApi}
        plugins={banners.length > 1 ? [autoplayRef.current] : []}
        className="w-full"
        opts={{ loop: banners.length > 1 }}
      >
        <CarouselContent>
          {banners.map((banner, i) => (
            <CarouselItem key={banner._id} aria-roledescription="slide" aria-label={`${i + 1} of ${banners.length}`}>
              <div data-surface="dark" className="grid overflow-hidden rounded-3xl bg-brand-ink text-white md:min-h-[380px] md:grid-cols-[1.1fr_1fr]">
                <div className="order-2 flex flex-col justify-center gap-4 p-6 sm:p-10 md:order-1">
                  {banner.badge && (
                    <span className="w-max rounded-full bg-sun px-3 py-1 text-xs font-bold text-ink">{banner.badge}</span>
                  )}
                  {i === 0 ? (
                    <h1 className="font-display text-3xl font-extrabold leading-[1.08] sm:text-4xl lg:text-5xl">{banner.title}</h1>
                  ) : (
                    <h2 className="font-display text-3xl font-extrabold leading-[1.08] sm:text-4xl lg:text-5xl">{banner.title}</h2>
                  )}
                  {banner.subtitle && <p className="max-w-md text-base text-white/80 sm:text-lg">{banner.subtitle}</p>}
                  {banner.ctaHref && banner.ctaLabel && (
                    <Link
                      href={banner.ctaHref}
                      className="mt-2 inline-flex h-12 w-max items-center gap-2 rounded-full bg-clay px-6 font-semibold text-white shadow-card hover:bg-clay-hover"
                    >
                      {banner.ctaLabel} <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  )}
                </div>
                <div
                  className="relative order-1 aspect-[16/10] md:order-2 md:aspect-auto"
                  style={{ backgroundColor: banner.bgColor || "var(--tt-sand)" }}
                >
                  {banner.productImages?.[0] && (
                    <Image
                      src={imageUrl(banner.productImages[0]).url()}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                      priority={i === 0}
                    />
                  )}
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {banners.length > 1 && (
          <>
            <div className="hidden md:block">
              <CarouselPrevious className="left-auto right-[4.25rem] top-auto bottom-4 h-11 w-11 translate-y-0 border-0 bg-white/90 text-ink shadow-card hover:bg-white" />
              <CarouselNext className="right-4 top-auto bottom-4 h-11 w-11 translate-y-0 border-0 bg-white/90 text-ink shadow-card hover:bg-white" />
            </div>
            <div className="mt-3 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                className="mr-1 flex h-8 w-8 items-center justify-center rounded-full text-ink-muted hover:bg-sand hover:text-ink"
              >
                {playing ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
              </button>
              {banners.map((b, i) => (
                <button
                  key={b._id}
                  type="button"
                  onClick={() => api?.scrollTo(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={selected === i}
                  className="flex h-6 min-w-6 items-center justify-center"
                >
                  <span className={cn("block h-1.5 rounded-full transition-all", selected === i ? "w-6 bg-brand" : "w-1.5 bg-line-strong")} />
                </button>
              ))}
            </div>
          </>
        )}
      </Carousel>
    </section>
  );
}
