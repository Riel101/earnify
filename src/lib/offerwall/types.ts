export interface OfferwallOffer {
  id: string;
  title: string;
  description: string;
  reward: number;
  category: string;
  imageUrl?: string;
  link: string;
  timeEstimate?: string;
  requirements?: string;
}

export interface OfferwallProvider {
  name: string;
  fetchOffers(userId: string): Promise<OfferwallOffer[]>;
  getOfferDetails(offerId: string): Promise<OfferwallOffer | null>;
  verifyCallback(payload: any): Promise<{ userId: string; reward: number; offerId: string } | null>;
}
