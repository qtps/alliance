import type { HeroBanner } from "../types/hero";

const HEROES_API_URL =
  "https://alliance-sourcing-bd-admin.vercel.app/api/heros";

// Check the external JSON shape before using it as a hero banner.
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isHeroBanner(value: unknown): value is HeroBanner {
  if (!isRecord(value) || !isRecord(value.cta)) {
    return false;
  }

  return (
    typeof value.title === "string" &&
    typeof value.description === "string" &&
    typeof value.image === "string" &&
    typeof value.cta.text === "string" &&
    typeof value.cta.href === "string"
  );
}

export async function getHeroes(signal?: AbortSignal): Promise<HeroBanner[]> {
  // Forward the route loader's signal so cancelled requests can be aborted.
  const response = await fetch(HEROES_API_URL, { signal });

  if (!response.ok) {
    throw new Response(`Hero API request failed with status ${response.status}.`, {
      status: 502,
      statusText: "Bad Gateway",
    });
  }

  // Parse as unknown and validate each banner before returning it to the UI.
  const payload: unknown = await response.json();
  if (!Array.isArray(payload)) {
    throw new Response("Hero API returned an invalid response.", {
      status: 502,
      statusText: "Bad Gateway",
    });
  }

  const items: unknown[] = payload;
  const heroes: HeroBanner[] = [];
  for (const item of items) {
    if (!isHeroBanner(item)) {
      throw new Response("Hero API returned an invalid banner.", {
        status: 502,
        statusText: "Bad Gateway",
      });
    }

    heroes.push(item);
  }

  return heroes;
}
