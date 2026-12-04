import { useEffect, useState } from "react";
import { homePageContent } from "../content/home-page";
import type { HeroBanner } from "../types/hero";

// Render an auto-advancing and manually controllable hero banner carousel.
export function HomeHero({ heroes }: { heroes: HeroBanner[] }) {
  // Track which banner slide is currently displayed.
  const [activeIndex, setActiveIndex] = useState(0);

  // Select the active hero banner object for the current slide index.
  const hero = heroes[activeIndex];

  useEffect(() => {
    // Skip setting up a timer if there is only one banner or none.
    if (heroes.length < 2) {
      return;
    }

    // Advance to the next slide every 5 seconds, wrapping back to 0 at the end.
    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % heroes.length);
    }, 5000);

    // Clear the running interval when the component unmounts or dependencies change.
    return () => window.clearInterval(intervalId);
  }, [activeIndex, heroes.length]);

  return (
    // Outer carousel section with accessibility attributes, full-height layout, and active background image.
    <section
      aria-labelledby="hero-title"
      aria-roledescription="carousel"
      className="relative mx-1.25 mb-1.25 flex min-h-[calc(100svh-58px)] items-center justify-center overflow-hidden bg-[#3a3835] bg-cover bg-center text-center text-white"
      role="region"
      style={{ backgroundImage: `url("${hero.image}")` }}
    >
      {/* Semi-transparent dark overlay to keep text readable over varying background photos. */}
      <div aria-hidden="true" className="absolute inset-0 bg-black/[0.58]" />

      {/* Centered content container sitting above the background and dark overlay. */}
      <div
        aria-live="off"
        className="relative z-1 w-[min(680px,calc(100%-40px))] py-16"
      >
        {/* Small pill badge showing the static hero label from page content. */}
        <span className="inline-flex rounded-full border border-white/20 bg-black/55 px-6 py-2.5 text-sm font-medium">
          {homePageContent.heroLabel}
        </span>

        {/* Main hero headline for the currently active slide. */}
        <h1
          className="mt-7 mb-0 text-[clamp(36px,5vw,72px)] font-bold leading-[1.18] tracking-[-0.055em] text-balance"
          id="hero-title"
        >
          {hero.title}
        </h1>

        {/* Supporting description text for the active slide. */}
        <p className="mx-auto mb-9 mt-7 max-w-[660px] text-base leading-[1.65] max-[420px]:text-sm">
          {hero.description}
        </p>

        {/* Primary and secondary call-to-action links. */}
        <div className="flex flex-wrap justify-center gap-4">
          {/* Navigate to the contact page. */}
          <a
            className="inline-flex min-h-15 min-w-44 items-center justify-center rounded-xl bg-[#169bd3] px-8 text-base font-semibold text-white transition-colors hover:bg-[#087eaf] motion-reduce:transition-none"
            href={homePageContent.contactHref}
          >
            Contact US
          </a>

          {/* Navigate to the learn-more destination. */}
          <a
            className="inline-flex min-h-15 min-w-44 items-center justify-center rounded-xl bg-white px-8 text-base font-semibold text-[#169bd3] transition-colors hover:bg-gray-100 motion-reduce:transition-none"
            href={homePageContent.learnMoreHref}
          >
            Learn More
          </a>
        </div>
      </div>

      {/* Render slide indicator buttons only when multiple banners exist. */}
      {heroes.length > 1 && (
        <div
          aria-label="Hero slide controls"
          className="absolute inset-x-0 bottom-5 z-1 flex items-center justify-center"
        >
          {/* Group of dot/pill buttons for jumping directly to any slide. */}
          <div className="flex items-center gap-2" role="group" aria-label="Choose slide">
            {heroes.map((item, index) => (
              // Jump to slide `index` when clicked and highlight it when active.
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