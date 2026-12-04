import type { HeroBanner } from "../types/hero";

// Define the API endpoint URL used to fetch hero banner data.
const HEROES_API_URL =
  "https://alliance-sourcing-bd-admin.vercel.app/api/heros";

// Verify that a value is a plain non-null object rather than null or an array.
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// Validate that an unknown value matches the expected HeroBanner shape.
function isHeroBanner(value: unknown): value is HeroBanner {
  // Ensure both the outer item and its nested cta property are valid objects first.
  if (!isRecord(value) || !isRecord(value.cta)) {
    return false;
  }

  // Confirm that every required banner and CTA field is a string.
  return (
    typeof value.title === "string" &&
    typeof value.description === "string" &&
    typeof value.image === "string" &&
    typeof value.cta.text === "string" &&
    typeof value.cta.href === "string"
  );
}

// Fetch hero banners from the API, validate every item, and return a typed list.
export async function getHeroes(signal?: AbortSignal): Promise<HeroBanner[]> {
  // Send the HTTP request and pass along the AbortSignal so in-flight calls can be cancelled.
  const response = await fetch(HEROES_API_URL, { signal });

  // Reject failed HTTP responses by throwing a 502 Bad Gateway Response.
  if (!response.ok) {
    throw new Response(`Hero API request failed with status ${response.status}.`, {
      status: 502,
      statusText: "Bad Gateway",
    });
  }

  // Parse the JSON body as unknown so runtime checks can verify its structure safely.
  const payload: unknown = await response.json();

  // Fail early with a 502 error if the top-level payload is not an array.
  if (!Array.isArray(payload)) {
    throw new Response("Hero API returned an invalid response.", {
      status: 502,
      statusText: "Bad Gateway",
    });
  }

  const items: unknown[] = payload;
  const heroes: HeroBanner[] = [];

  // Iterate through every element in the array and check its banner structure.
  for (const item of items) {
    // Stop immediately and throw a 502 error if any single banner is malformed.
    if (!isHeroBanner(item)) {
      throw new Response("Hero API returned an invalid banner.", {
        status: 502,
        statusText: "Bad Gateway",
      });
    }

    // Append the verified banner to the output list.
    heroes.push(item);
  }

  // Return the validated array of hero banners once all checks pass.
  return heroes;
}