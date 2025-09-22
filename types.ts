export enum AssetType {
  Stock = "Stock",
  Crypto = "Crypto",
  ETF = "ETF",
  Commodity = "Commodity",
}

export interface Asset {
  id: string;
  ticker: string;
  name: string;
  type: AssetType;
  quantity: number;
  avgPrice: number;
  currentPrice: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  sources?: GroundingSource[];
}

export interface GroundingSource {
    web: {
        uri: string;
        title: string;
    }
}