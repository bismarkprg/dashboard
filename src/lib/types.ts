export interface User {
  name: string;
  avatarUrl: string;
}

export interface Balances {
  id: string;
  type: "fiat" | "crypto";
  name: string;
  asset: string;
  amountCrypto: number | null;
  amountFiat: number;
}

export interface P2PListing {
  id: string;
  type: "buy" | "sell";
  user: {
    name: string;
    avatarUrl: string;
    reputation: number;
    completedOrders: number;
  };
  price: number;
  asset: "BTC" | "ETH" | "USDT";
  limits: {
    min: number;
    max: number;
  };
  paymentMethods: string[];
}

export interface MyPublication {
  id: string;
  type: 'Compra' | 'Venta';
  asset: 'BTC' | 'ETH' | 'USDT';
  price: number;
  limits: string;
  status: 'Activa' | 'Pausada';
}


export interface InvestmentProduct {
  id: string;
  title: string;
  asset: "BTC" | "USDT";
  apr: number;
  term: string;
  minInvestment: number;
}

export interface ActiveInvestment {
  id: string;
  product: string;
  asset: "BTC" | "USDT";
  amountInvested: number;
  interestGenerated: number;
  expiryDate: string;
  status: 'Activa';
}
