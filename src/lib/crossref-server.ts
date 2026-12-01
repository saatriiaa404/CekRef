// One Crossref client per server process, so the "max 3 requests at once" limit and the
// rate-limit spacing apply across all users, not per request.
import type { CrossrefClient } from "./crossref";
import { createCrossrefFromEnv } from "./crossref-env";

let client: Promise<CrossrefClient> | null = null;

export function getCrossref(): Promise<CrossrefClient> {
  client ??= createCrossrefFromEnv();
  return client;
}
