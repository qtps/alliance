import { HomeHero } from "../components/home-hero";
import { SiteHeader } from "../components/site-header";
import { getHeroes } from "../services/heroes.server";
import type { Route } from "./+types/home";

export async function loader({ request }: Route.LoaderArgs) {
  // getHeroes fetches and validates standalone banners from the admin API; this flow does not join other data.
  const heroes = await getHeroes(request.signal);
  const hero = heroes[0];

  if (!hero) {
    throw new Response("The hero API returned no banners.", {
      status: 502,
      statusText: "Bad Gateway",
    });
  }

  return { heroes };
}

export function meta({ loaderData }: Route.MetaArgs) {
  // The first API banner supplies page metadata; the full list is used by the hero carousel.
  const hero = loaderData.heroes[0];

  return [
    { title: `${hero.title} | Alliance Sourcing BD` },
    {
      name: "description",
      content: hero.description,
    },
  ];
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <main className="min-h-svh min-w-[320px] bg-[#17191b] pt-1.25">
      <SiteHeader />
      {/* Loader data flows directly into the carousel; no client-side refetch or data join is needed. */}
      <HomeHero heroes={loaderData.heroes} />
    </main>
  );
}
