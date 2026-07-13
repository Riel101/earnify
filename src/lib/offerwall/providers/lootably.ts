import { OfferwallProvider, OfferwallOffer } from "../types";

export class LootablyProvider implements OfferwallProvider {
  name = "Lootably";

  async fetchOffers(_userId: string): Promise<OfferwallOffer[]> {
    // TODO: Implement Lootably API integration
    return [];
  }

  async getOfferDetails(_offerId: string): Promise<OfferwallOffer | null> {
    return null;
  }

  async verifyCallback(_payload: any): Promise<{ userId: string; reward: number; offerId: string } | null> {
    return null;
  }
}
