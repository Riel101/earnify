import { OfferwallProvider, OfferwallOffer } from "../types";

export class AdGateMediaProvider implements OfferwallProvider {
  name = "AdGate Media";

  async fetchOffers(_userId: string): Promise<OfferwallOffer[]> {
    // TODO: Implement AdGate Media API integration
    return [];
  }

  async getOfferDetails(_offerId: string): Promise<OfferwallOffer | null> {
    return null;
  }

  async verifyCallback(_payload: any): Promise<{ userId: string; reward: number; offerId: string } | null> {
    return null;
  }
}
