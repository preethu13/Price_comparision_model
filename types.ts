export interface PricePoint {
  date: string;
  price: number;
}

export interface RetailerOffer {
  name: string;
  price: number;
  url: string;
  inStock: boolean;
  shipping: string;
}

export interface AlternativeProduct {
  name: string;
  price: number;
  reason: string;
}

export interface RegionalStats {
  region: string;
  salesVolume: number; // Represents "products brought"
  rating: number;
}

export interface ProductData {
  id: string;
  name: string;
  description: string;
  category: string;
  imageUrl: string;
  currentBestPrice: number;
  currency: string;
  rating: number;
  reviewCount: number;
  recommendation: 'BUY_NOW' | 'WAIT' | 'NEUTRAL';
  confidenceScore: number; // 0 to 100
  recommendationReason: string;
  offers: RetailerOffer[];
  priceHistory: PricePoint[];
  alternatives: AlternativeProduct[];
  regionalStats: RegionalStats[];
}

export interface SearchState {
  status: 'idle' | 'loading' | 'success' | 'error';
  data: ProductData | null;
  error: string | null;
}