import { TrendingUp, TrendingDown } from 'lucide-react';

interface StockCardProps {
  symbol: string;
  name: string;
  price: number;
  change: number;
  volume?: string;
  showVolume?: boolean;
}

const StockCard = ({ symbol, name, price, change, volume, showVolume = true }: StockCardProps) => {
  const isPositive = change >= 0;

  return (
    <div className="flex items-center justify-between p-3 bg-card rounded-lg border hover:shadow-md transition-shadow">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-foreground">{symbol}</span>
          {isPositive ? (
            <TrendingUp className="w-4 h-4 text-success" />
          ) : (
            <TrendingDown className="w-4 h-4 text-destructive" />
          )}
        </div>
        <p className="text-xs text-muted-foreground truncate">{name}</p>
      </div>
      <div className="text-right">
        <p className="font-semibold text-foreground">₹{price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
        <p className={`text-sm font-medium ${isPositive ? 'text-success' : 'text-destructive'}`}>
          {isPositive ? '+' : ''}{change.toFixed(2)}%
        </p>
        {showVolume && volume && (
          <p className="text-xs text-muted-foreground">{volume}</p>
        )}
      </div>
    </div>
  );
};

export default StockCard;