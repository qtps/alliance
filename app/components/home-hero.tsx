import { useEffect, useState } from "react";
import { homePageContent } from "../content/home-page";
import type { HeroBanner } from "../types/hero";

export function HomeHero({ heroes }: { heroes: HeroBanner[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const hero = heroes[activeIndex];

  useEffect(() => {
    if (heroes.length < 2) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % heroes.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [activeIndex, heroes.length]);

  return (
    <section
      aria-labelledby="hero-title"
      aria-roledescription="carousel"
      className="relative mx-1.25 mb-1.25 flex min-h-[calc(100svh-58px)] items-center justify-center overflow-hidden bg-[#3a3835] bg-cover bg-center text-center text-white"
      role="region"
      style={{ backgroundImage: `url("${hero.image}")` }}
    >
      <div aria-hidden="true" className="absolute inset-0 bg-black/[0.58]" />
      <div
        aria-live="off"
        className="relative z-1 w-[min(680px,calc(100%-40px))] py-16"
      >
        <span className="inline-flex rounded-full border border-white/20 bg-black/55 px-6 py-2.5 text-sm font-medium">
          {homePageContent.heroLabel}
        </span>
        <h1
          className="mt-7 mb-0 text-[clamp(36px,5vw,72px)] font-bold leading-[1.18] tracking-[-0.055em] text-balance"
          id="hero-title"
        >
          {hero.title}
        </h1>
        <p className="mx-auto mb-9 mt-7 max-w-[660px] text-base leading-[1.65] max-[420px]:text-sm">
          {hero.description}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            className="inline-flex min-h-15 min-w-44 items-center justify-center rounded-xl bg-[#169bd3] px-8 text-base font-semibold text-white transition-colors hover:bg-[#087eaf] motion-reduce:transition-none"
            href={homePageContent.contactHref}
          >
            Contact US
          </a>
          <a
            className="inline-flex min-h-15 min-w-44 items-center justify-center rounded-xl bg-white px-8 text-base font-semibold text-[#169bd3] transition-colors hover:bg-gray-100 motion-reduce:transition-none"
            href={homePageContent.learnMoreHref}
          >
            Learn More
          </a>
        </div>
      </div>
      {heroes.length > 1 && (
        <div
          aria-label="Hero slide controls"
          className="absolute inset-x-0 bottom-5 z-1 flex items-center justify-center"
        >
          <div className="flex items-center gap-2" role="group" aria-label="Choose slide">
            {heroes.map((item, index) => (
              <button
                aria-current={index === activeIndex ? "true" : undefined}
                aria-label={`Go to slide ${index + 1}: ${item.title}`}
                className={`h-2.5 rounded-full transition-all motion-reduce:transition-none ${
                  index === activeIndex
                    ? "w-6 bg-white"
                    : "w-2.5 bg-white/55 hover:bg-white/85"
                }`}
                key={`${item.title}-${index}`}
                onClick={() => setActiveIndex(index)}
                type="button"
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
