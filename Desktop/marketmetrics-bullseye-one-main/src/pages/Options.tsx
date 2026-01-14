import Layout from '@/components/layout/Layout';
import { optionChainData } from '@/data/mockData';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const Options = () => {
  const spotPrice = optionChainData.spotPrice;

  return (
    <Layout>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold">Option Chain</h1>
        <div className="flex items-center gap-3">
          <Select defaultValue="NIFTY">
            <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="NIFTY">NIFTY</SelectItem>
              <SelectItem value="BANKNIFTY">BANKNIFTY</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue={optionChainData.expiryDates[0]}>
            <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
            <SelectContent>
              {optionChainData.expiryDates.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>
      <p className="text-sm text-muted-foreground mb-4">Spot: <span className="font-semibold text-foreground">{spotPrice.toLocaleString()}</span></p>
      <div className="overflow-x-auto">
        <table className="data-table text-xs">
          <thead>
            <tr className="bg-success/10"><th colSpan={4} className="text-center text-success">CALLS</th><th className="bg-muted">Strike</th><th colSpan={4} className="text-center text-destructive bg-destructive/10">PUTS</th></tr>
            <tr><th>OI</th><th>Chg OI</th><th>LTP</th><th>Chg</th><th className="bg-muted">Price</th><th>Chg</th><th>LTP</th><th>Chg OI</th><th>OI</th></tr>
          </thead>
          <tbody>
            {optionChainData.data.map((row) => {
              const isITM = row.strikePrice < spotPrice;
              return (
                <tr key={row.strikePrice} className={isITM ? 'bg-success/5' : ''}>
                  <td>{(row.callOI / 1000).toFixed(0)}K</td>
                  <td className={row.callChangeOI >= 0 ? 'text-success' : 'text-destructive'}>{(row.callChangeOI / 1000).toFixed(0)}K</td>
                  <td className="font-medium">{row.callLTP.toFixed(2)}</td>
                  <td className={row.callChange >= 0 ? 'text-success' : 'text-destructive'}>{row.callChange.toFixed(2)}</td>
                  <td className="font-bold bg-muted text-center">{row.strikePrice}</td>
                  <td className={row.putChange >= 0 ? 'text-success' : 'text-destructive'}>{row.putChange.toFixed(2)}</td>
                  <td className="font-medium">{row.putLTP.toFixed(2)}</td>
                  <td className={row.putChangeOI >= 0 ? 'text-success' : 'text-destructive'}>{(row.putChangeOI / 1000).toFixed(0)}K</td>
                  <td>{(row.putOI / 1000).toFixed(0)}K</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Layout>
  );
};

export default Options;