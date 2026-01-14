import { TrendingUp, TrendingDown } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface IndexCardProps {
  name: string;
  value: number;
  change: number;
  changePercent: number;
  isPositive: boolean;
}

const IndexCard = ({ name, value, change, changePercent, isPositive }: IndexCardProps) => {
  return (
    <Card className="p-4 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-medium text-muted-foreground">{name}</h3>
          <p className="text-2xl font-bold text-foreground mt-1">
            {value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </p>
        </div>
        <div className={`flex items-center gap-1 ${isPositive ? 'text-success' : 'text-destructive'}`}>
          {isPositive ? (
            <TrendingUp className="w-5 h-5" />
          ) : (
            <TrendingDown className="w-5 h-5" />
          )}
        </div>
      </div>
      <div className={`flex items-center gap-2 mt-2 ${isPositive ? 'text-success' : 'text-destructive'}`}>
        <span className="text-sm font-medium">
          {isPositive ? '+' : ''}{change.toFixed(2)}
        </span>
        <span className={`text-xs px-2 py-0.5 rounded-full ${
          isPositive ? 'bg-success/10' : 'bg-destructive/10'
        }`}>
          {isPositive ? '+' : ''}{changePercent.toFixed(2)}%
        </span>
      </div>
    </Card>
  );
};

export default IndexCard;