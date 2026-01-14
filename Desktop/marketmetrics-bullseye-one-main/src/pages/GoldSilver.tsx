import Layout from '@/components/layout/Layout';
import { goldSilverData } from '@/data/mockData';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';

const GoldSilver = () => {
  const { gold, silver, historicalGold, historicalSilver } = goldSilverData;

  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-6">Gold & Silver Prices</h1>
      
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-card p-5 rounded-lg border">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">Gold (24K)</h2>
              <p className="text-3xl font-bold mt-2">₹{gold.price24K.toLocaleString()}<span className="text-sm font-normal text-muted-foreground">/g</span></p>
            </div>
            <div className={`flex items-center gap-1 ${gold.isPositive ? 'text-success' : 'text-destructive'}`}>
              {gold.isPositive ? <TrendingUp className="w-6 h-6" /> : <TrendingDown className="w-6 h-6" />}
              <span className="font-semibold">{gold.isPositive ? '+' : ''}{gold.change} ({gold.changePercent}%)</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
            <div><span className="text-muted-foreground">22K:</span> ₹{gold.price22K}/g</div>
            <div><span className="text-muted-foreground">18K:</span> ₹{gold.price18K}/g</div>
          </div>
        </div>
        <div className="bg-card p-5 rounded-lg border">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">Silver</h2>
              <p className="text-3xl font-bold mt-2">₹{silver.pricePerKg.toLocaleString()}<span className="text-sm font-normal text-muted-foreground">/kg</span></p>
            </div>
            <div className={`flex items-center gap-1 ${silver.isPositive ? 'text-success' : 'text-destructive'}`}>
              {silver.isPositive ? <TrendingUp className="w-6 h-6" /> : <TrendingDown className="w-6 h-6" />}
              <span className="font-semibold">{silver.change} ({silver.changePercent}%)</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-card p-4 rounded-lg border">
          <h3 className="font-semibold mb-3">Gold Price Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={historicalGold}><XAxis dataKey="date" tick={{ fontSize: 10 }} /><YAxis domain={['dataMin - 50', 'dataMax + 50']} /><Tooltip /><Line type="monotone" dataKey="price" stroke="hsl(var(--warning))" strokeWidth={2} dot={false} /></LineChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-card p-4 rounded-lg border">
          <h3 className="font-semibold mb-3">Silver Price Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={historicalSilver}><XAxis dataKey="date" tick={{ fontSize: 10 }} /><YAxis domain={['dataMin - 500', 'dataMax + 500']} /><Tooltip /><Line type="monotone" dataKey="price" stroke="hsl(var(--muted-foreground))" strokeWidth={2} dot={false} /></LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="font-semibold mb-3">City-wise Gold Prices (24K)</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {gold.cities.map((c) => (
            <div key={c.city} className="bg-card p-3 rounded-lg border text-center">
              <p className="text-sm text-muted-foreground">{c.city}</p>
              <p className="font-semibold">₹{c.price24K}</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default GoldSilver;