import { OfferwallProvider } from "./types";
import { CPXResearchProvider } from "./providers/cpx-research";
import { AdGateMediaProvider } from "./providers/adgate-media";
import { OfferToroProvider } from "./providers/offertoro";
import { LootablyProvider } from "./providers/lootably";

const providers: Record<string, OfferwallProvider> = {
  "CPX Research": new CPXResearchProvider(),
  "AdGate Media": new AdGateMediaProvider(),
  "OfferToro": new OfferToroProvider(),
  "Lootably": new LootablyProvider(),
};

export function getProvider(name: string): OfferwallProvider | null {
  return providers[name] || null;
}

export function getAllProviders(): OfferwallProvider[] {
  return Object.values(providers);
}

export async function fetchAllOffers(userId: string) {
  const allOffers = await Promise.all(
    Object.values(providers).map((p) => p.fetchOffers(userId))
  );

  return allOffers.flat();
}
