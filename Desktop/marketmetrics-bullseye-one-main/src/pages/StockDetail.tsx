import { useState } from 'react';
import { useParams } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { hindustanCopperData } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Clock, 
  Bookmark, 
  Calendar, 
  ArrowRight, 
  Info,
  BarChart3,
  Users
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const StockDetail = () => {
  const { symbol } = useParams<{ symbol: string }>();
  const [selectedTimeframe, setSelectedTimeframe] = useState('1D');
  const [selectedFinancialTab, setSelectedFinancialTab] = useState('Revenue');
  const [selectedFinancialPeriod, setSelectedFinancialPeriod] = useState('Quarterly');
  const [selectedShareholdingPeriod, setSelectedShareholdingPeriod] = useState('Dec 25');
  const [activeTab, setActiveTab] = useState('Overview');

  // For now, we'll use Hindustan Copper data
  const stock = hindustanCopperData;

  const timeframes = ['NSE', '1D', '1W', '1M', '3M', '6M', '1Y', '3Y', '5Y', 'All'];
  
  // Prepare chart data
  const chartData = stock.chartData['1D'].map((point, index) => ({
    time: point.time,
    price: point.price,
  }));

  // Calculate price position in range (for the bar indicators)
  const todayPricePosition = ((stock.currentPrice - stock.performance.today.low) / 
    (stock.performance.today.high - stock.performance.today.low)) * 100;
  
  const week52PricePosition = ((stock.currentPrice - stock.performance.week52.low) / 
    (stock.performance.week52.high - stock.performance.week52.low)) * 100;

  // Financial chart data
  const getFinancialData = () => {
    const tab = selectedFinancialTab.toLowerCase();
    if (tab === 'revenue') return stock.financials.revenue;
    if (tab === 'profit') return stock.financials.profit;
    if (tab === 'net worth') return stock.financials.netWorth;
    return stock.financials.revenue;
  };
  const financialData = getFinancialData();

  return (
    <Layout>
      <div className="max-w-7xl mx-auto">
        {/* Stock Header */}
        <div className="mb-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary">{stock.logo}</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">{stock.name}</h1>
                <div className="flex items-center gap-4 mt-2">
                  <span className="text-3xl font-bold text-foreground">
                    ₹{stock.currentPrice.toFixed(2)}
                  </span>
                  <span className={`text-lg font-semibold ${stock.isPositive ? 'text-success' : 'text-destructive'}`}>
                    {stock.isPositive ? '+' : ''}{stock.change.toFixed(2)} ({stock.isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%) 1D
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" className="gap-2">
                <Clock className="w-4 h-4" />
                Create Alert
              </Button>
              <Button variant="outline" className="gap-2">
                <Bookmark className="w-4 h-4" />
                Watchlist
              </Button>
            </div>
          </div>
        </div>

        {/* Chart Section */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="h-80 mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
                  <XAxis 
                    dataKey="time" 
                    stroke="hsl(var(--muted-foreground))"
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))"
                    style={{ fontSize: '12px' }}
                    domain={['dataMin - 10', 'dataMax + 10']}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="price" 
                    stroke="hsl(var(--success))" 
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            
            {/* Timeframe Selector */}
            <div className="flex items-center gap-2 flex-wrap">
              {timeframes.map((tf) => (
                <Button
                  key={tf}
                  variant={selectedTimeframe === tf ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedTimeframe(tf)}
                  className={selectedTimeframe === tf ? '' : 'bg-transparent'}
                >
                  {tf}
                </Button>
              ))}
              <div className="ml-auto flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-muted-foreground" />
                <Button variant="outline" size="sm" className="gap-2">
                  <Users className="w-4 h-4" />
                  Terminal
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Create Stock SIP Section */}
        <Card className="mb-6 bg-muted/50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-primary" />
                <div>
                  <h3 className="font-semibold text-foreground">Create Stock SIP</h3>
                  <p className="text-sm text-muted-foreground">Automate your investments in this Stock.</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        {/* Bottom Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList className="grid w-full grid-cols-3 max-w-md">
            <TabsTrigger value="Overview">Overview</TabsTrigger>
            <TabsTrigger value="News">News</TabsTrigger>
            <TabsTrigger value="Events">Events</TabsTrigger>
          </TabsList>

          <TabsContent value="Overview" className="mt-6">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {/* Performance Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    Performance
                    <Info className="w-4 h-4 text-muted-foreground" />
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Today's Data */}
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Today's Low</span>
                      <span className="text-muted-foreground">Today's High</span>
                    </div>
                    <div className="flex justify-between text-sm font-semibold mb-2">
                      <span>₹{stock.performance.today.low.toFixed(2)}</span>
                      <span>₹{stock.performance.today.high.toFixed(2)}</span>
                    </div>
                    <div className="relative h-2 bg-muted rounded-full">
                      <div 
                        className="absolute h-2 bg-foreground rounded-full"
                        style={{ width: `${todayPricePosition}%` }}
                      />
                      <div 
                        className="absolute w-0 h-0 border-l-[6px] border-l-foreground border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent"
                        style={{ left: `${todayPricePosition}%`, top: '-2px' }}
                      />
                    </div>
                  </div>

                  {/* 52 Week Data */}
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">52W Low</span>
                      <span className="text-muted-foreground">52W High</span>
                    </div>
                    <div className="flex justify-between text-sm font-semibold mb-2">
                      <span>₹{stock.performance.week52.low.toFixed(2)}</span>
                      <span>₹{stock.performance.week52.high.toFixed(2)}</span>
                    </div>
                    <div className="relative h-2 bg-muted rounded-full">
                      <div 
                        className="absolute h-2 bg-foreground rounded-full"
                        style={{ width: `${week52PricePosition}%` }}
                      />
                      <div 
                        className="absolute w-0 h-0 border-l-[6px] border-l-foreground border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent"
                        style={{ left: `${week52PricePosition}%`, top: '-2px' }}
                      />
                    </div>
                  </div>

                  {/* Other Metrics */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                    <div>
                      <p className="text-sm text-muted-foreground">Open</p>
                      <p className="font-semibold">₹{stock.performance.today.open.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Prev. Close</p>
                      <p className="font-semibold">₹{stock.performance.today.prevClose.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Volume</p>
                      <p className="font-semibold">{stock.performance.volume.toLocaleString('en-IN')}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total traded value</p>
                      <p className="font-semibold">{stock.performance.totalTradedValue} Cr</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Upper Circuit</p>
                      <p className="font-semibold">₹{stock.performance.upperCircuit.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Lower Circuit</p>
                      <p className="font-semibold">₹{stock.performance.lowerCircuit.toFixed(2)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Fundamentals Section */}
              <Card>
                <CardHeader>
                  <CardTitle>Fundamentals</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Market Cap</p>
                      <p className="font-semibold">₹{stock.fundamentals.marketCap.toLocaleString('en-IN')}Cr</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">ROE</p>
                      <p className="font-semibold">{stock.fundamentals.roe.toFixed(2)}%</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">P/E Ratio(TTM)</p>
                      <p className="font-semibold">{stock.fundamentals.peRatio.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">EPS(TTM)</p>
                      <p className="font-semibold">{stock.fundamentals.eps.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">P/B Ratio</p>
                      <p className="font-semibold">{stock.fundamentals.pbRatio.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Dividend Yield</p>
                      <p className="font-semibold">{stock.fundamentals.dividendYield.toFixed(2)}%</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Industry P/E</p>
                      <p className="font-semibold">{stock.fundamentals.industryPE.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Book Value</p>
                      <p className="font-semibold">{stock.fundamentals.bookValue.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Debt to Equity</p>
                      <p className="font-semibold">{stock.fundamentals.debtToEquity.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Face Value</p>
                      <p className="font-semibold">{stock.fundamentals.faceValue}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Financials Section */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Financials</CardTitle>
                <div className="flex items-center gap-2 mt-4">
                  <Tabs value={selectedFinancialTab} onValueChange={setSelectedFinancialTab}>
                    <TabsList>
                      <TabsTrigger value="Revenue">Revenue</TabsTrigger>
                      <TabsTrigger value="Profit">Profit</TabsTrigger>
                      <TabsTrigger value="Net Worth">Net Worth</TabsTrigger>
                    </TabsList>
                  </Tabs>
                  <div className="ml-auto flex items-center gap-2">
                    <Button
                      variant={selectedFinancialPeriod === 'Quarterly' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedFinancialPeriod('Quarterly')}
                    >
                      Quarterly
                    </Button>
                    <Button
                      variant={selectedFinancialPeriod === 'Yearly' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedFinancialPeriod('Yearly')}
                    >
                      Yearly
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-4 text-right text-sm text-muted-foreground">
                  *All values are in Rs. Cr
                </div>
                <div className="h-64 mb-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={financialData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
                      <XAxis 
                        dataKey="quarter" 
                        stroke="hsl(var(--muted-foreground))"
                        style={{ fontSize: '12px' }}
                      />
                      <YAxis 
                        stroke="hsl(var(--muted-foreground))"
                        style={{ fontSize: '12px' }}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px'
                        }}
                      />
                      <Bar dataKey="value" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="text-right">
                  <Button variant="link" className="text-primary">
                    See Details
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* About Section */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>About {stock.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{stock.about}...Read more</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Parent Organisation</p>
                    <p className="font-semibold">{stock.parentOrganisation}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Founded</p>
                    <p className="font-semibold">{stock.founded}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Managing Director</p>
                    <p className="font-semibold">{stock.managingDirector}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">NSE Symbol</p>
                    <p className="font-semibold">{stock.nseSymbol}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Shareholding Pattern */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Shareholding Pattern</CardTitle>
                <div className="flex items-center gap-2 mt-4">
                  {['Dec 24', 'Mar 25', 'Jun 25', 'Sep 25', 'Dec 25'].map((period) => (
                    <Button
                      key={period}
                      variant={selectedShareholdingPeriod === period ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedShareholdingPeriod(period)}
                    >
                      {period}
                    </Button>
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(stock.shareholding[selectedShareholdingPeriod as keyof typeof stock.shareholding] || stock.shareholding['Dec 25']).map(([key, value]) => (
                    <div key={key}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">
                          {key === 'promoters' ? 'Promoters' : 
                           key === 'retailAndOthers' ? 'Retail And Others' :
                           key === 'foreignInstitutions' ? 'Foreign Institutions' :
                           key === 'mutualFunds' ? 'Mutual Funds' : key}
                        </span>
                        <span className="font-semibold">{value.toFixed(2)}%</span>
                      </div>
                      <div className="relative h-3 bg-muted rounded-full">
                        <div 
                          className="absolute h-3 bg-success rounded-full"
                          style={{ width: `${value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="link" className="mt-4 text-primary">
                  See More
                </Button>
              </CardContent>
            </Card>

            {/* Top Mutual Funds */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Top Mutual Funds Invested({stock.topMutualFunds.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {stock.topMutualFunds.map((fund, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <span className="text-sm font-medium flex-1">{fund.name}</span>
                      <span className="text-sm font-semibold">{fund.aum.toFixed(2)}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Similar Stocks */}
            <Card>
              <CardHeader>
                <CardTitle>Similar Stocks</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {stock.similarStocks.map((similarStock, index) => {
                    const similarWeek52Position = ((similarStock.currentPrice - similarStock.week52Low) / 
                      (similarStock.week52High - similarStock.week52Low)) * 100;
                    return (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-semibold">{similarStock.name}</span>
                            <Bookmark className="w-4 h-4 text-muted-foreground" />
                          </div>
                          <div className="flex items-center gap-4 mb-2">
                            <div className="flex-1">
                              <div className="relative h-2 bg-muted rounded-full">
                                <div 
                                  className="absolute h-2 bg-foreground rounded-full"
                                  style={{ width: `${similarWeek52Position}%` }}
                                />
                                <div 
                                  className="absolute w-0 h-0 border-l-[4px] border-l-foreground border-t-[3px] border-t-transparent border-b-[3px] border-b-transparent"
                                  style={{ left: `${similarWeek52Position}%`, top: '-1px' }}
                                />
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-4 text-sm">
                            <div>
                              <span className="text-muted-foreground">MARKET PRICE: </span>
                              <span className="font-semibold">₹{similarStock.marketPrice.toFixed(2)}</span>
                              <span className={similarStock.change >= 0 ? 'text-success ml-1' : 'text-destructive ml-1'}>
                                ({similarStock.change >= 0 ? '+' : ''}{similarStock.change.toFixed(2)}%)
                              </span>
                            </div>
                            <div>
                              <span className="text-muted-foreground">P/E RATIO: </span>
                              <span className="font-semibold">{similarStock.peRatio.toFixed(2)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="News" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>News</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">News content will be displayed here.</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="Events" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Events</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Events content will be displayed here.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default StockDetail;
