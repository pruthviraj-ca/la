import Layout from '@/components/layout/Layout';
import { fiiDiiData, fiiDiiSectorData } from '@/data/mockData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const FiiDii = () => {
  const chartData = fiiDiiData.map(d => ({ date: d.date.slice(5), FII: d.fiiNet, DII: d.diiNet }));

  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-6">FII/DII Activity</h1>
      
      <div className="bg-card p-4 rounded-lg border mb-6">
        <h2 className="font-semibold mb-4">Net Activity (₹ Cr)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="FII" fill="hsl(var(--accent))" />
            <Bar dataKey="DII" fill="hsl(var(--success))" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div>
          <h2 className="font-semibold mb-3">Daily Activity</h2>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead><tr><th>Date</th><th>FII Buy</th><th>FII Sell</th><th>FII Net</th><th>DII Net</th></tr></thead>
              <tbody>
                {fiiDiiData.slice(0, 5).map((d) => (
                  <tr key={d.date}>
                    <td>{d.date}</td>
                    <td>₹{d.fiiBuy.toFixed(0)}</td>
                    <td>₹{d.fiiSell.toFixed(0)}</td>
                    <td className={d.fiiNet >= 0 ? 'text-success' : 'text-destructive'}>₹{d.fiiNet.toFixed(0)}</td>
                    <td className={d.diiNet >= 0 ? 'text-success' : 'text-destructive'}>₹{d.diiNet.toFixed(0)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div>
          <h2 className="font-semibold mb-3">Sector-wise Activity</h2>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead><tr><th>Sector</th><th>FII Buy</th><th>FII Sell</th><th>DII</th></tr></thead>
              <tbody>
                {fiiDiiSectorData.map((d) => (
                  <tr key={d.sector}>
                    <td>{d.sector}</td>
                    <td>₹{d.fiiBuy.toFixed(0)}</td>
                    <td>₹{d.fiiSell.toFixed(0)}</td>
                    <td className={d.diiActivity === 'Buying' ? 'text-success' : 'text-destructive'}>{d.diiActivity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default FiiDii;