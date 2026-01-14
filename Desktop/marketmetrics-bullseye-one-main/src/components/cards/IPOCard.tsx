import { Calendar, TrendingUp } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface IPOCardProps {
  name: string;
  logo: string;
  type: 'Mainboard' | 'SME';
  issueSize: string;
  priceRange: string;
  closeDate?: string;
  openDate?: string;
  listingDate?: string;
  subscription?: number;
  listingGain?: number;
  lotSize: number;
  status: 'open' | 'upcoming' | 'closed';
}

const IPOCard = ({
  name,
  logo,
  type,
  issueSize,
  priceRange,
  closeDate,
  openDate,
  listingDate,
  subscription,
  listingGain,
  lotSize,
  status,
}: IPOCardProps) => {
  return (
    <Card className="p-4 hover:shadow-lg transition-shadow">
      <div className="flex items-start gap-3">
        <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center text-2xl">
          {logo}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-foreground truncate">{name}</h3>
            <Badge variant={type === 'Mainboard' ? 'default' : 'secondary'} className="text-xs">
              {type}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground mt-1">₹{priceRange}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-4">
        <div>
          <p className="text-xs text-muted-foreground">Issue Size</p>
          <p className="font-medium text-foreground">₹{issueSize}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Lot Size</p>
          <p className="font-medium text-foreground">{lotSize} shares</p>
        </div>
      </div>

      {status === 'open' && (
        <>
          <div className="flex items-center gap-2 mt-3 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>Closes: {closeDate}</span>
          </div>
          {subscription && (
            <div className="mt-3 p-2 bg-success/10 rounded-lg">
              <p className="text-sm font-medium text-success">
                Subscribed: {subscription.toFixed(2)}x
              </p>
            </div>
          )}
          <Button className="w-full mt-3 bg-accent hover:bg-accent/90 text-accent-foreground">
            Apply Now
          </Button>
        </>
      )}

      {status === 'upcoming' && (
        <>
          <div className="flex items-center gap-2 mt-3 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>Opens: {openDate}</span>
          </div>
          <Button variant="outline" className="w-full mt-3">
            Set Reminder
          </Button>
        </>
      )}

      {status === 'closed' && (
        <>
          <div className="flex items-center gap-2 mt-3 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>Listed: {listingDate}</span>
          </div>
          <div className="flex items-center justify-between mt-3">
            {subscription && (
              <div>
                <p className="text-xs text-muted-foreground">Subscription</p>
                <p className="font-medium text-foreground">{subscription.toFixed(2)}x</p>
              </div>
            )}
            {listingGain !== undefined && (
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Listing Gain</p>
                <p className={`font-medium flex items-center gap-1 ${listingGain >= 0 ? 'text-success' : 'text-destructive'}`}>
                  <TrendingUp className="w-4 h-4" />
                  {listingGain >= 0 ? '+' : ''}{listingGain.toFixed(1)}%
                </p>
              </div>
            )}
          </div>
        </>
      )}
    </Card>
  );
};

export default IPOCard;