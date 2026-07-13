import { OfferwallProvider, OfferwallOffer } from "../types";

export class CPXResearchProvider implements OfferwallProvider {
  name = "CPX Research";

  async fetchOffers(_userId: string): Promise<OfferwallOffer[]> {
    // TODO: Implement CPX Research API integration
    return [];
  }

  async getOfferDetails(_offerId: string): Promise<OfferwallOffer | null> {
    return null;
  }

  async verifyCallback(_payload: any): Promise<{ userId: string; reward: number; offerId: string } | null> {
    return null;
  }
}
