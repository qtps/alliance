import { Menu, X } from "lucide-react";
import { useState } from "react";
import { homeNavigation, homePageContent } from "../content/home-page";

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="relative z-10 mx-1.25 grid min-h-12 grid-cols-[1fr_auto_1fr] items-center bg-[rgb(248_248_248/84%)] px-[2.4%] backdrop-blur-sm max-[760px]:grid-cols-[1fr_auto_auto] max-[760px]:gap-x-3 max-[760px]:px-[4%]">
      <a
        aria-label="Alliance Sourcing BD home"
        className="inline-flex w-fit flex-col text-[10px] font-extrabold leading-[1.05] tracking-[-0.02em] text-[#14191d]"
        href="/"
      >
        {homePageContent.brand.map((line) => (
          <span className="last:text-[9px]" key={line}>
            {line}
          </span>
        ))}
      </a>
      <nav
        aria-label="Main navigation"
        className={` flex items-center gap-8.5 text-md font-medium max-[760px]:absolute max-[760px]:top-full max-[760px]:right-0 max-[760px]:left-0 max-[760px]:z-10 max-[760px]:flex-col max-[760px]:items-stretch max-[760px]:gap-0 max-[760px]:bg-[rgb(248_248_248/97%)] max-[760px]:px-3 max-[760px]:py-1.5 max-[760px]:text-xl max-[760px]:shadow-[0_8px_16px_rgb(0_0_0/14%)] ${isMenuOpen ? "max-[760px]:flex" : "max-[760px]:hidden"}`}
        id="main-navigation"
      >
        {homeNavigation.map((item) => (
          <a
            aria-current={item.current ? "page" : undefined}
            className={`transition-colors hover:text-[#159bd3] max-[760px]:px-2 max-[760px]:py-3 ${item.current ? "text-[#159bd3]" : ""} [&+a]:max-[760px]:border-t [&+a]:max-[760px]:border-[#17212b]/10 `}
            href={item.href}
            key={item.href}
            onClick={() => setIsMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <button
        aria-controls="main-navigation"
        aria-expanded={isMenuOpen}
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        className="hidden h-8.5 w-8.5 items-center justify-center rounded bg-transparent p-0 max-[760px]:col-start-3 max-[760px]:row-start-1 max-[760px]:flex"
        onClick={() => setIsMenuOpen((open) => !open)}
        type="button"
      >
        {isMenuOpen ? (
          <X aria-hidden="true" className="h-5 w-5 stroke-[1.8]" />
        ) : (
          <Menu aria-hidden="true" className="h-5 w-5 stroke-[1.8]" />
        )}
      </button>
      <a
        className="justify-self-end rounded-md bg-[#169bd3] px-4 py-2.25 text-[9px] font-semibold text-white transition-colors hover:bg-[#087eaf] max-[760px]:col-start-2 max-[760px]:row-start-1 max-[760px]:px-3.25 max-[760px]:py-2"
        href={homePageContent.contactHref}
        onClick={() => setIsMenuOpen(false)}
      >
        Contact US
      </a>
    </header>
  );
}
