import { CryptoData } from "@/lib/crypto-data";

interface CryptoCardProps {
  crypto: CryptoData;
  onClick: (cryptoId: string) => void;
}

export function CryptoCard({ crypto, onClick }: CryptoCardProps) {
  const isPositive = crypto.change >= 0;

  return (
    <div 
      className="bg-white rounded-xl shadow-lg p-6 crypto-card transition-transform cursor-pointer"
      onClick={() => onClick(crypto.id)}
      data-testid={`crypto-card-${crypto.id}`}
    >
      <div className="flex items-center space-x-4 mb-4">
        <img 
          src={crypto.image} 
          alt={crypto.name} 
          className="w-12 h-12 rounded-full"
          data-testid={`crypto-logo-${crypto.id}`}
        />
        <div>
          <h3 className="text-lg font-semibold text-gray-900" data-testid={`crypto-name-${crypto.id}`}>
            {crypto.name}
          </h3>
          <p className="text-sm text-gray-500" data-testid={`crypto-symbol-${crypto.id}`}>
            {crypto.symbol}
          </p>
        </div>
      </div>
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-gray-900" data-testid={`crypto-price-${crypto.id}`}>
            ${crypto.price.toLocaleString()}
          </span>
          <span 
            className={`px-2 py-1 rounded-lg text-sm font-medium ${
              isPositive 
                ? 'bg-success-100 text-success-600' 
                : 'bg-danger-100 text-danger-600'
            }`}
            data-testid={`crypto-change-${crypto.id}`}
          >
            {isPositive ? '+' : ''}{crypto.change}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-1">
          <div 
            className={`h-1 rounded-full ${
              isPositive ? 'bg-success-500' : 'bg-danger-500'
            }`} 
            style={{ width: `${Math.abs(crypto.change) * 10}%` }}
          />
        </div>
      </div>
    </div>
  );
}
