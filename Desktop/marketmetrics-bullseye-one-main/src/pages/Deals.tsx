import Layout from '@/components/layout/Layout';
import { bulkDeals, blockDeals } from '@/data/mockData';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const Deals = () => {
  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-6">Bulk & Block Deals</h1>
      <Tabs defaultValue="bulk" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="bulk">Bulk Deals</TabsTrigger>
          <TabsTrigger value="block">Block Deals</TabsTrigger>
        </TabsList>
        <TabsContent value="bulk">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead><tr><th>Date</th><th>Symbol</th><th>Client</th><th>Type</th><th>Qty</th><th>Price</th><th>Value (Cr)</th></tr></thead>
              <tbody>
                {bulkDeals.map((d, i) => (
                  <tr key={i}>
                    <td>{d.date}</td>
                    <td className="font-medium">{d.symbol}</td>
                    <td>{d.client}</td>
                    <td className={d.type === 'Buy' ? 'text-success' : 'text-destructive'}>{d.type}</td>
                    <td>{d.quantity.toLocaleString()}</td>
                    <td>₹{d.price}</td>
                    <td>₹{d.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>
        <TabsContent value="block">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead><tr><th>Date</th><th>Symbol</th><th>Client</th><th>Type</th><th>Qty</th><th>Price</th><th>Value (Cr)</th></tr></thead>
              <tbody>
                {blockDeals.map((d, i) => (
                  <tr key={i}>
                    <td>{d.date}</td>
                    <td className="font-medium">{d.symbol}</td>
                    <td>{d.client}</td>
                    <td className={d.type === 'Buy' ? 'text-success' : 'text-destructive'}>{d.type}</td>
                    <td>{d.quantity.toLocaleString()}</td>
                    <td>₹{d.price}</td>
                    <td>₹{d.value}</td>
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

export default Deals;