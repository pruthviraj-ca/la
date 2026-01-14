import Layout from '@/components/layout/Layout';
import IndexCard from '@/components/cards/IndexCard';
import StockCard from '@/components/cards/StockCard';
import SectorCard from '@/components/cards/SectorCard';
import { marketIndices, topGainers, topLosers, sectors, tradingSignals } from '@/data/mockData';
import { TrendingUp, TrendingDown, BarChart3 } from 'lucide-react';

const Index = () => {
  return (
    <Layout>
      {/* Market Indices */}
      <section className="mb-8">
        <h2 className="section-title mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-accent" />
          Market Overview
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {marketIndices.map((index) => (
            <IndexCard key={index.name} {...index} />
          ))}
        </div>
      </section>

      {/* Gainers & Losers */}
      <section className="mb-8">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h2 className="section-title mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-success" />
              Top Gainers
            </h2>
            <div className="space-y-2">
              {topGainers.map((stock) => (
                <StockCard key={stock.symbol} {...stock} />
              ))}
            </div>
          </div>
          <div>
            <h2 className="section-title mb-4 flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-destructive" />
              Top Losers
            </h2>
            <div className="space-y-2">
              {topLosers.map((stock) => (
                <StockCard key={stock.symbol} {...stock} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="mb-8">
        <h2 className="section-title mb-4">Sectors Today</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
          {sectors.map((sector) => (
            <SectorCard key={sector.name} {...sector} />
          ))}
        </div>
      </section>

      {/* Trading Signals */}
      <section>
        <h2 className="section-title mb-4">Trading Signals</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {tradingSignals.map((signal, idx) => (
            <div key={idx} className={`p-4 rounded-lg border text-center ${signal.type === 'Bullish' ? 'bg-success/5 border-success/20' : 'bg-destructive/5 border-destructive/20'}`}>
              <span className="text-2xl">{signal.icon}</span>
              <p className="text-sm font-medium mt-2">{signal.signal}</p>
              <p className={`text-lg font-bold ${signal.type === 'Bullish' ? 'text-success' : 'text-destructive'}`}>{signal.count}</p>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default Index;