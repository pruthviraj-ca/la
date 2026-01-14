import Layout from '@/components/layout/Layout';
import IPOCard from '@/components/cards/IPOCard';
import { ipoData } from '@/data/mockData';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const IPO = () => {
  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-6">IPO Dashboard</h1>
      <Tabs defaultValue="open" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="open">Open ({ipoData.open.length})</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming ({ipoData.upcoming.length})</TabsTrigger>
          <TabsTrigger value="closed">Recently Closed ({ipoData.closed.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="open">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ipoData.open.map((ipo) => <IPOCard key={ipo.name} {...ipo} status="open" />)}
          </div>
        </TabsContent>
        <TabsContent value="upcoming">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ipoData.upcoming.map((ipo) => <IPOCard key={ipo.name} {...ipo} status="upcoming" />)}
          </div>
        </TabsContent>
        <TabsContent value="closed">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ipoData.closed.map((ipo) => <IPOCard key={ipo.name} {...ipo} status="closed" />)}
          </div>
        </TabsContent>
      </Tabs>
    </Layout>
  );
};

export default IPO;