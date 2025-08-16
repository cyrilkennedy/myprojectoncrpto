export interface CryptoData {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change: number;
  image: string;
}

export const cryptoData: CryptoData[] = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    price: 50123.45,
    change: 2.5,
    image: 'https://images.unsplash.com/photo-1640340434855-6084b1f4901c?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64'
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    price: 3456.78,
    change: -1.2,
    image: 'https://images.unsplash.com/photo-1621504450181-5d356f61d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64'
  },
  {
    id: 'cardano',
    name: 'Cardano',
    symbol: 'ADA',
    price: 1.23,
    change: 5.8,
    image: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64'
  },
  {
    id: 'binance-coin',
    name: 'Binance Coin',
    symbol: 'BNB',
    price: 312.45,
    change: 3.4,
    image: 'https://images.unsplash.com/photo-1622630998477-20aa696ecb05?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64'
  },
  {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    price: 67.89,
    change: -2.1,
    image: 'https://images.unsplash.com/photo-1642790595397-7047dc98fa72?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64'
  },
  {
    id: 'ripple',
    name: 'XRP',
    symbol: 'XRP',
    price: 0.789,
    change: 1.8,
    image: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64'
  },
  {
    id: 'polkadot',
    name: 'Polkadot',
    symbol: 'DOT',
    price: 8.45,
    change: 4.2,
    image: 'https://images.unsplash.com/photo-1640826205842-9d80b3c90f88?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64'
  },
  {
    id: 'dogecoin',
    name: 'Dogecoin',
    symbol: 'DOGE',
    price: 0.123,
    change: -0.5,
    image: 'https://images.unsplash.com/photo-1621544402532-6e4c27e57fcb?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64'
  }
];
