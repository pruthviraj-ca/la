import { useState } from 'react';
import Layout from '@/components/layout/Layout';
import StockCard from '@/components/cards/StockCard';
import { topGainers } from '@/data/mockData';
import { Star, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Watchlist = () => {
  const [watchlist, setWatchlist] = useState(topGainers.slice(0, 3));

  return (
    <Layout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold flex items-center gap-2"><Star className="w-6 h-6 text-warning" />My Watchlist</h1>
        <Button variant="outline" className="gap-2"><Plus className="w-4 h-4" />Add Stock</Button>
      </div>
      {watchlist.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <Star className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>Your watchlist is empty. Add stocks to track them here.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          {watchlist.map((stock) => <StockCard key={stock.symbol} {...stock} />)}
        </div>
      )}
    </Layout>
  );
};

export default Watchlist;