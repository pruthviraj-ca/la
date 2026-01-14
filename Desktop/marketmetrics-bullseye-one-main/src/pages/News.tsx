import Layout from '@/components/layout/Layout';
import { newsData } from '@/data/mockData';
import { Badge } from '@/components/ui/badge';
import { Clock, ExternalLink } from 'lucide-react';

const News = () => {
  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-6">Market News & Updates</h1>
      <div className="space-y-4">
        {newsData.map((news) => (
          <div key={news.id} className="bg-card p-4 rounded-lg border hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="secondary">{news.category}</Badge>
                  <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3" />{news.time}</span>
                </div>
                <h3 className="font-semibold text-foreground hover:text-accent cursor-pointer">{news.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{news.source}</p>
              </div>
              <ExternalLink className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
};

export default News;