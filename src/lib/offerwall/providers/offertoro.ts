import { OfferwallProvider, OfferwallOffer } from "../types";

export class OfferToroProvider implements OfferwallProvider {
  name = "OfferToro";

  async fetchOffers(_userId: string): Promise<OfferwallOffer[]> {
    // TODO: Implement OfferToro API integration
    return [];
  }

  async getOfferDetails(_offerId: string): Promise<OfferwallOffer | null> {
    return null;
  }

  async verifyCallback(_payload: any): Promise<{ userId: string; reward: number; offerId: string } | null> {
    return null;
  }
}
