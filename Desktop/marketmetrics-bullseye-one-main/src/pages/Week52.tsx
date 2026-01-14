import Layout from '@/components/layout/Layout';
import { weekHigh52, weekLow52 } from '@/data/mockData';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TrendingUp, TrendingDown } from 'lucide-react';

const Week52 = () => {
  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-6">52 Week High/Low</h1>
      <Tabs defaultValue="high" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="high" className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4" /> 52 Week High
          </TabsTrigger>
          <TabsTrigger value="low" className="flex items-center gap-2">
            <TrendingDown className="w-4 h-4" /> 52 Week Low
          </TabsTrigger>
        </TabsList>
        <TabsContent value="high">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead><tr><th>Symbol</th><th>Name</th><th>Price</th><th>52W High</th><th>52W Low</th><th>Change</th></tr></thead>
              <tbody>
                {weekHigh52.map((s) => (
                  <tr key={s.symbol}>
                    <td className="font-medium">{s.symbol}</td>
                    <td>{s.name}</td>
                    <td>₹{s.price.toLocaleString()}</td>
                    <td className="text-success">₹{s.high52.toLocaleString()}</td>
                    <td>₹{s.low52.toLocaleString()}</td>
                    <td className="text-success">+{s.change}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>
        <TabsContent value="low">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead><tr><th>Symbol</th><th>Name</th><th>Price</th><th>52W High</th><th>52W Low</th><th>Change</th></tr></thead>
              <tbody>
                {weekLow52.map((s) => (
                  <tr key={s.symbol}>
                    <td className="font-medium">{s.symbol}</td>
                    <td>{s.name}</td>
                    <td>₹{s.price.toLocaleString()}</td>
                    <td>₹{s.high52.toLocaleString()}</td>
                    <td className="text-destructive">₹{s.low52.toLocaleString()}</td>
                    <td className="text-destructive">{s.change}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>
      </Tabs>
    </Layout>
  );
};

export default Week52;