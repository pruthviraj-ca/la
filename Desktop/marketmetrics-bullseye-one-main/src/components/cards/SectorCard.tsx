interface SectorCardProps {
  name: string;
  gainers: number;
  losers: number;
  change: number;
  isPositive: boolean;
}

const SectorCard = ({ name, gainers, losers, change, isPositive }: SectorCardProps) => {
  const total = gainers + losers;
  const gainerPercent = (gainers / total) * 100;

  return (
    <div className="flex items-center gap-4 p-3 bg-card rounded-lg border hover:shadow-md transition-shadow">
      <div className="flex-1 min-w-0">
        <p className="font-medium text-foreground">{name}</p>
        <div className="flex items-center gap-2 mt-1">
          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-success rounded-full"
              style={{ width: `${gainerPercent}%` }}
            />
          </div>
          <span className="text-xs text-muted-foreground whitespace-nowrap">
            {gainers}/{losers}
          </span>
        </div>
      </div>
      <div className={`text-right ${isPositive ? 'text-success' : 'text-destructive'}`}>
        <span className="font-semibold">
          {isPositive ? '+' : ''}{change.toFixed(2)}%
        </span>
      </div>
    </div>
  );
};

export default SectorCard;