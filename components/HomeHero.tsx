"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { TrustBadges } from "./TrustBadges";
import { PhoneIcon, WhatsAppIcon, ArrowRight } from "./icons";
import { telLink, whatsappLink } from "@/lib/config";

export function HomeHero({ images }: { images: string[] }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % images.length), 4500);
    return () => clearInterval(t);
  }, [images.length]);

  return (
    <section className="relative overflow-hidden bg-charcoal">
      {/* Rotating background */}
      <div className="absolute inset-0">
        {images.map((src, i) => (
          <div
            key={src}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              i === idx ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={src}
              alt=""
              fill
              priority={i === 0}
              loading={i === 0 ? undefined : "lazy"}
              sizes="100vw"
              className={`object-cover ${i === idx ? "animate-kenburns" : ""}`}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/80 to-charcoal/50" />
      </div>

      <div className="container-px relative">
        <div className="max-w-2xl py-16 sm:py-24 lg:py-28">
          <span className="eyebrow bg-gold/15 text-gold-light">
            Invisible Grills &amp; Safety Nets Across Karnataka
          </span>
          <h1 className="mt-5 text-balance font-heading text-4xl font-extrabold leading-tight text-ivory sm:text-5xl lg:text-6xl">
            Hiranya Enterprises – Invisible Grills &amp; Safety Nets Solutions
          </h1>
          <p className="mt-5 max-w-xl text-sm text-ivory/80 sm:text-base lg:text-lg">
            Custom installation of safety nets, SS 316 invisible grills, balcony
            nets, pigeon nets, bird nets, bird spikes, cloth hangers and sports
            nets for apartments, independent houses and commercial buildings
            across Hosapete, Hubballi, Dharwad, Ballari, Bengaluru &amp; Mysuru.
          </p>

          <div className="mt-7 flex max-w-full flex-wrap gap-3">
            <Link href="/contact" className="btn-gold">
              Get Free Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappLink("Hello Hiranya Enterprises, I would like a free quote.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp Now
            </a>
            <a href={telLink} className="btn-outline border-white/20 bg-white/10 text-ivory hover:bg-white/20">
              <PhoneIcon className="h-4 w-4" /> Call Now
            </a>
          </div>

          <div className="mt-8">
            <TrustBadges light />
          </div>
        </div>
      </div>
    </section>
  );
}
