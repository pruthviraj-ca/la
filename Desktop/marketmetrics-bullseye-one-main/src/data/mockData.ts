// Market Indices
export const marketIndices = [
  { name: 'NIFTY 50', value: 24832.15, change: 235.45, changePercent: 0.96, isPositive: true },
  { name: 'SENSEX', value: 81765.86, change: 754.28, changePercent: 0.93, isPositive: true },
  { name: 'NIFTY BANK', value: 53456.70, change: -187.35, changePercent: -0.35, isPositive: false },
  { name: 'NIFTY IT', value: 44532.80, change: 523.15, changePercent: 1.19, isPositive: true },
];

// Top Gainers
export const topGainers = [
  { symbol: 'TATAPOWER', name: 'Tata Power Co.', price: 456.75, change: 8.52, volume: '12.5M' },
  { symbol: 'ADANIENT', name: 'Adani Enterprises', price: 2845.30, change: 7.23, volume: '8.2M' },
  { symbol: 'ZOMATO', name: 'Zomato Ltd.', price: 278.45, change: 6.89, volume: '45.3M' },
  { symbol: 'BHARTIARTL', name: 'Bharti Airtel', price: 1623.80, change: 5.67, volume: '6.8M' },
  { symbol: 'PAYTM', name: 'One 97 Comm.', price: 845.20, change: 5.12, volume: '15.6M' },
];

// Top Losers
export const topLosers = [
  { symbol: 'WIPRO', name: 'Wipro Ltd.', price: 478.90, change: -4.56, volume: '9.3M' },
  { symbol: 'HCLTECH', name: 'HCL Technologies', price: 1856.45, change: -3.89, volume: '4.5M' },
  { symbol: 'TECHM', name: 'Tech Mahindra', price: 1678.30, change: -3.45, volume: '3.2M' },
  { symbol: 'INFY', name: 'Infosys Ltd.', price: 1923.55, change: -2.87, volume: '7.8M' },
  { symbol: 'TATAMOTORS', name: 'Tata Motors', price: 1045.20, change: -2.34, volume: '18.5M' },
];

// Sectors
export const sectors = [
  { name: 'IT Services', gainers: 8, losers: 12, change: -1.25, isPositive: false },
  { name: 'Banking', gainers: 15, losers: 5, change: 1.45, isPositive: true },
  { name: 'Pharma', gainers: 10, losers: 8, change: 0.78, isPositive: true },
  { name: 'Auto', gainers: 6, losers: 14, change: -0.92, isPositive: false },
  { name: 'FMCG', gainers: 12, losers: 8, change: 0.56, isPositive: true },
  { name: 'Energy', gainers: 18, losers: 2, change: 2.34, isPositive: true },
  { name: 'Metals', gainers: 7, losers: 13, change: -1.67, isPositive: false },
  { name: 'Realty', gainers: 14, losers: 6, change: 1.89, isPositive: true },
];

// 52 Week High Stocks
export const weekHigh52 = [
  { symbol: 'RELIANCE', name: 'Reliance Industries', price: 3045.80, high52: 3050.00, low52: 2180.00, change: 2.34 },
  { symbol: 'TCS', name: 'Tata Consultancy', price: 4567.90, high52: 4580.00, low52: 3125.00, change: 1.89 },
  { symbol: 'HDFCBANK', name: 'HDFC Bank Ltd.', price: 1823.45, high52: 1830.00, low52: 1363.00, change: 1.56 },
  { symbol: 'ICICIBANK', name: 'ICICI Bank Ltd.', price: 1245.60, high52: 1250.00, low52: 890.00, change: 2.12 },
  { symbol: 'SBIN', name: 'State Bank of India', price: 845.30, high52: 850.00, low52: 543.00, change: 1.78 },
  { symbol: 'BAJFINANCE', name: 'Bajaj Finance', price: 7890.45, high52: 7900.00, low52: 5890.00, change: 2.45 },
  { symbol: 'LT', name: 'Larsen & Toubro', price: 3678.90, high52: 3690.00, low52: 2456.00, change: 1.67 },
  { symbol: 'MARUTI', name: 'Maruti Suzuki', price: 12456.80, high52: 12500.00, low52: 9234.00, change: 1.92 },
];

// 52 Week Low Stocks
export const weekLow52 = [
  { symbol: 'VEDL', name: 'Vedanta Ltd.', price: 234.50, high52: 456.00, low52: 230.00, change: -3.45 },
  { symbol: 'IDEA', name: 'Vodafone Idea', price: 12.85, high52: 18.50, low52: 12.50, change: -4.23 },
  { symbol: 'YESBANK', name: 'Yes Bank Ltd.', price: 18.90, high52: 28.00, low52: 18.50, change: -2.89 },
  { symbol: 'BANDHANBNK', name: 'Bandhan Bank', price: 178.45, high52: 289.00, low52: 175.00, change: -3.12 },
  { symbol: 'PNB', name: 'Punjab National Bank', price: 89.30, high52: 142.00, low52: 88.00, change: -2.56 },
];

// FII/DII Data
export const fiiDiiData = [
  { date: '2024-12-20', fiiBuy: 12456.78, fiiSell: 10234.56, fiiNet: 2222.22, diiBuy: 8976.54, diiSell: 7654.32, diiNet: 1322.22 },
  { date: '2024-12-19', fiiBuy: 11234.56, fiiSell: 13456.78, fiiNet: -2222.22, diiBuy: 9876.54, diiSell: 6543.21, diiNet: 3333.33 },
  { date: '2024-12-18', fiiBuy: 14567.89, fiiSell: 12345.67, fiiNet: 2222.22, diiBuy: 7654.32, diiSell: 8765.43, diiNet: -1111.11 },
  { date: '2024-12-17', fiiBuy: 10234.56, fiiSell: 11234.56, fiiNet: -1000.00, diiBuy: 8765.43, diiSell: 7654.32, diiNet: 1111.11 },
  { date: '2024-12-16', fiiBuy: 13456.78, fiiSell: 11234.56, fiiNet: 2222.22, diiBuy: 9876.54, diiSell: 8765.43, diiNet: 1111.11 },
  { date: '2024-12-13', fiiBuy: 15678.90, fiiSell: 12345.67, fiiNet: 3333.23, diiBuy: 6543.21, diiSell: 7654.32, diiNet: -1111.11 },
  { date: '2024-12-12', fiiBuy: 12345.67, fiiSell: 14567.89, fiiNet: -2222.22, diiBuy: 8765.43, diiSell: 6543.21, diiNet: 2222.22 },
];

// FII/DII Sector-wise Data
export const fiiDiiSectorData = [
  { sector: 'Financial Services', fiiBuy: 4567.89, fiiSell: 3456.78, diiActivity: 'Buying' },
  { sector: 'IT Services', fiiBuy: 2345.67, fiiSell: 3456.78, diiActivity: 'Selling' },
  { sector: 'Oil & Gas', fiiBuy: 1234.56, fiiSell: 987.65, diiActivity: 'Buying' },
  { sector: 'Pharma', fiiBuy: 876.54, fiiSell: 1234.56, diiActivity: 'Selling' },
  { sector: 'Auto', fiiBuy: 2345.67, fiiSell: 1876.54, diiActivity: 'Buying' },
  { sector: 'FMCG', fiiBuy: 1567.89, fiiSell: 1234.56, diiActivity: 'Buying' },
];

// IPO Data
export const ipoData = {
  open: [
    { name: 'Mobikwik Systems', logo: '💳', type: 'Mainboard', issueSize: '572 Cr', priceRange: '265-279', closeDate: '2024-12-23', subscription: 119.32, lotSize: 53 },
    { name: 'Sai Life Sciences', logo: '🧪', type: 'Mainboard', issueSize: '3043 Cr', priceRange: '522-549', closeDate: '2024-12-23', subscription: 10.25, lotSize: 27 },
  ],
  upcoming: [
    { name: 'NTPC Green Energy', logo: '⚡', type: 'Mainboard', issueSize: '10000 Cr', priceRange: '102-108', openDate: '2024-12-25', lotSize: 138 },
    { name: 'Vishal Mega Mart', logo: '🛒', type: 'Mainboard', issueSize: '8000 Cr', priceRange: '74-78', openDate: '2024-12-27', lotSize: 190 },
    { name: 'Mamata Machinery', logo: '⚙️', type: 'SME', issueSize: '180 Cr', priceRange: '230-243', openDate: '2024-12-30', lotSize: 61 },
  ],
  closed: [
    { name: 'Inventurus Knowledge', logo: '📚', type: 'Mainboard', issueSize: '2498 Cr', priceRange: '1265-1329', listingDate: '2024-12-19', subscription: 52.68, listingGain: 43.5 },
    { name: 'One MobiKwik Systems', logo: '💳', type: 'Mainboard', issueSize: '572 Cr', priceRange: '265-279', listingDate: '2024-12-18', subscription: 119.32, listingGain: 58.2 },
    { name: 'Carraro India', logo: '🚜', type: 'Mainboard', issueSize: '1250 Cr', priceRange: '668-704', listingDate: '2024-12-20', subscription: 1.12, listingGain: -2.3 },
  ],
};

// Option Chain Data
export const optionChainData = {
  underlying: 'NIFTY',
  spotPrice: 24832.15,
  expiryDates: ['26-Dec-2024', '02-Jan-2025', '09-Jan-2025', '30-Jan-2025'],
  data: [
    { strikePrice: 24600, callOI: 2456789, callChangeOI: 123456, callLTP: 285.50, callChange: 12.35, putLTP: 52.30, putChange: -8.45, putChangeOI: -98765, putOI: 1876543 },
    { strikePrice: 24650, callOI: 1987654, callChangeOI: 87654, callLTP: 248.75, callChange: 15.20, putLTP: 65.80, putChange: -6.30, putChangeOI: -76543, putOI: 2134567 },
    { strikePrice: 24700, callOI: 2345678, callChangeOI: 145678, callLTP: 215.30, callChange: 18.45, putLTP: 82.50, putChange: -10.25, putChangeOI: -54321, putOI: 1765432 },
    { strikePrice: 24750, callOI: 1654321, callChangeOI: 65432, callLTP: 185.60, callChange: 22.15, putLTP: 102.30, putChange: -14.50, putChangeOI: -43210, putOI: 1543210 },
    { strikePrice: 24800, callOI: 3456789, callChangeOI: 234567, callLTP: 158.90, callChange: 28.75, putLTP: 126.45, putChange: -18.90, putChangeOI: 32109, putOI: 2987654 },
    { strikePrice: 24850, callOI: 2876543, callChangeOI: -123456, callLTP: 135.25, callChange: -12.30, putLTP: 155.80, putChange: 22.45, putChangeOI: 145678, putOI: 2654321 },
    { strikePrice: 24900, callOI: 1987654, callChangeOI: -87654, callLTP: 112.80, callChange: -18.45, putLTP: 188.50, putChange: 28.90, putChangeOI: 198765, putOI: 2345678 },
    { strikePrice: 24950, callOI: 1654321, callChangeOI: -54321, callLTP: 92.30, callChange: -22.15, putLTP: 225.75, putChange: 35.60, putChangeOI: 234567, putOI: 1876543 },
    { strikePrice: 25000, callOI: 4567890, callChangeOI: -345678, callLTP: 74.60, callChange: -28.90, putLTP: 268.30, putChange: 42.35, putChangeOI: 345678, putOI: 3456789 },
  ],
};

// Gold Silver Prices
export const goldSilverData = {
  gold: {
    price24K: 7245,
    price22K: 6642,
    price18K: 5434,
    change: 125,
    changePercent: 1.75,
    isPositive: true,
    unit: 'per gram',
    cities: [
      { city: 'Mumbai', price24K: 7245, price22K: 6642 },
      { city: 'Delhi', price24K: 7258, price22K: 6654 },
      { city: 'Chennai', price24K: 7235, price22K: 6632 },
      { city: 'Kolkata', price24K: 7248, price22K: 6645 },
      { city: 'Bangalore', price24K: 7242, price22K: 6639 },
      { city: 'Hyderabad', price24K: 7240, price22K: 6637 },
    ],
  },
  silver: {
    pricePerKg: 85650,
    pricePerGram: 85.65,
    change: -320,
    changePercent: -0.37,
    isPositive: false,
    cities: [
      { city: 'Mumbai', pricePerKg: 85650 },
      { city: 'Delhi', pricePerKg: 85720 },
      { city: 'Chennai', pricePerKg: 85580 },
      { city: 'Kolkata', pricePerKg: 85690 },
    ],
  },
  historicalGold: [
    { date: '2024-12-20', price: 7245 },
    { date: '2024-12-19', price: 7120 },
    { date: '2024-12-18', price: 7085 },
    { date: '2024-12-17', price: 7150 },
    { date: '2024-12-16', price: 7098 },
    { date: '2024-12-13', price: 7045 },
    { date: '2024-12-12', price: 6980 },
    { date: '2024-12-11', price: 7025 },
    { date: '2024-12-10', price: 6950 },
    { date: '2024-12-09', price: 6920 },
  ],
  historicalSilver: [
    { date: '2024-12-20', price: 85650 },
    { date: '2024-12-19', price: 85970 },
    { date: '2024-12-18', price: 84500 },
    { date: '2024-12-17', price: 84200 },
    { date: '2024-12-16', price: 83800 },
    { date: '2024-12-13', price: 83450 },
    { date: '2024-12-12', price: 82900 },
  ],
};

// Bulk Deals
export const bulkDeals = [
  { date: '2024-12-20', symbol: 'TATAPOWER', client: 'Morgan Stanley Asia', type: 'Buy', quantity: 2500000, price: 452.30, value: 1130.75 },
  { date: '2024-12-20', symbol: 'ZOMATO', client: 'Goldman Sachs', type: 'Sell', quantity: 5000000, price: 275.80, value: 1379.00 },
  { date: '2024-12-20', symbol: 'ADANIENT', client: 'CLSA Global Markets', type: 'Buy', quantity: 1500000, price: 2820.45, value: 4230.68 },
  { date: '2024-12-19', symbol: 'PAYTM', client: 'SBI Mutual Fund', type: 'Buy', quantity: 3000000, price: 840.50, value: 2521.50 },
  { date: '2024-12-19', symbol: 'BHARTIARTL', client: 'HDFC Life Insurance', type: 'Sell', quantity: 1800000, price: 1618.75, value: 2913.75 },
];

// Block Deals
export const blockDeals = [
  { date: '2024-12-20', symbol: 'RELIANCE', client: 'Fidelity Investments', type: 'Buy', quantity: 8500000, price: 3040.25, value: 25842.13 },
  { date: '2024-12-20', symbol: 'HDFCBANK', client: 'Vanguard Group', type: 'Sell', quantity: 6000000, price: 1820.50, value: 10923.00 },
  { date: '2024-12-19', symbol: 'TCS', client: 'BlackRock Inc.', type: 'Buy', quantity: 4500000, price: 4560.80, value: 20523.60 },
  { date: '2024-12-19', symbol: 'ICICIBANK', client: 'JP Morgan Chase', type: 'Sell', quantity: 5500000, price: 1242.35, value: 6832.93 },
];

// News Data
export const newsData = [
  { id: 1, title: 'Nifty 50 hits new all-time high, crosses 24,800 mark', category: 'Markets', time: '2 hours ago', source: 'Economic Times' },
  { id: 2, title: 'FIIs turn net buyers after 5 consecutive days of selling', category: 'FII/DII', time: '3 hours ago', source: 'Moneycontrol' },
  { id: 3, title: 'Mobikwik IPO subscribed 119x on final day', category: 'IPO', time: '4 hours ago', source: 'LiveMint' },
  { id: 4, title: 'Gold prices surge as Fed signals rate cuts in 2025', category: 'Commodities', time: '5 hours ago', source: 'Reuters' },
  { id: 5, title: 'IT stocks under pressure amid global tech selloff', category: 'Sectors', time: '6 hours ago', source: 'Bloomberg' },
  { id: 6, title: 'Banking stocks rally on strong credit growth data', category: 'Sectors', time: '7 hours ago', source: 'CNBC' },
  { id: 7, title: 'SEBI introduces new framework for algo trading', category: 'Regulatory', time: '8 hours ago', source: 'Business Standard' },
  { id: 8, title: 'Adani Group stocks surge on infrastructure investments', category: 'Stocks', time: '9 hours ago', source: 'Financial Express' },
];

// Trading Signals
export const tradingSignals = [
  { type: 'Bullish', signal: 'Resistance Breakout', count: 23, icon: '📈' },
  { type: 'Bullish', signal: 'MACD Bullish Crossover', count: 18, icon: '📊' },
  { type: 'Bullish', signal: 'RSI Oversold Recovery', count: 12, icon: '🔄' },
  { type: 'Bearish', signal: 'Support Breakdown', count: 15, icon: '📉' },
  { type: 'Bearish', signal: 'MACD Bearish Crossover', count: 8, icon: '📊' },
  { type: 'Bearish', signal: 'RSI Overbought', count: 21, icon: '⚠️' },
];

// Hindustan Copper Stock Data
export const hindustanCopperData = {
  symbol: 'HINDCOPPER',
  name: 'Hindustan Copper',
  nseSymbol: 'HINDCOPPER',
  currentPrice: 572.80,
  change: 33.35,
  changePercent: 6.18,
  isPositive: true,
  exchange: 'NSE',
  logo: 'HCL',
  managingDirector: 'Shri. Ghanshyam Sharma',
  parentOrganisation: 'Hindustan Copper Limited',
  founded: 1967,
  
  // Performance Data
  performance: {
    today: {
      low: 545.65,
      high: 576.00,
      open: 548.05,
      prevClose: 539.45,
    },
    week52: {
      low: 183.82,
      high: 576.00,
    },
    volume: 53419763,
    totalTradedValue: 3060, // in Cr
    upperCircuit: 687.35,
    lowerCircuit: 458.25,
  },
  
  // Fundamentals
  fundamentals: {
    marketCap: 52171, // in Cr
    peRatio: 91.91,
    pbRatio: 17.50,
    industryPE: 17.34,
    debtToEquity: 0.05,
    roe: 19.05,
    eps: 5.87,
    dividendYield: 0.27,
    bookValue: 30.84,
    faceValue: 5,
  },
  
  // Financials
  financials: {
    revenue: [
      { quarter: "Sep '24", value: 550 },
      { quarter: "Dec '24", value: 344 },
      { quarter: "Mar '25", value: 777 },
      { quarter: "Jun '25", value: 527 },
      { quarter: "Sep '25", value: 729 },
    ],
    profit: [
      { quarter: "Sep '24", value: 120 },
      { quarter: "Dec '24", value: 85 },
      { quarter: "Mar '25", value: 180 },
      { quarter: "Jun '25", value: 145 },
      { quarter: "Sep '25", value: 165 },
    ],
    netWorth: [
      { quarter: "Sep '24", value: 8500 },
      { quarter: "Dec '24", value: 8700 },
      { quarter: "Mar '25", value: 9200 },
      { quarter: "Jun '25", value: 9400 },
      { quarter: "Sep '25", value: 9600 },
    ],
  },
  
  // About
  about: "Hindustan Copper Limited, a government enterprise, is uniquely positioned as the nation's only vertically integrated copper producer, managing the entire value chain. Its core vision is to be a leading metal mining company, maximizing shareholder value by sustainably exploring, developing, and mining copper and related minerals.",
  
  // Shareholding Pattern
  shareholding: {
    'Dec 24': {
      promoters: 66.14,
      retailAndOthers: 21.73,
      foreignInstitutions: 6.56,
      mutualFunds: 5.57,
    },
    'Mar 25': {
      promoters: 66.14,
      retailAndOthers: 21.73,
      foreignInstitutions: 6.56,
      mutualFunds: 5.57,
    },
    'Jun 25': {
      promoters: 66.14,
      retailAndOthers: 21.73,
      foreignInstitutions: 6.56,
      mutualFunds: 5.57,
    },
    'Sep 25': {
      promoters: 66.14,
      retailAndOthers: 21.73,
      foreignInstitutions: 6.56,
      mutualFunds: 5.57,
    },
    'Dec 25': {
      promoters: 66.14,
      retailAndOthers: 21.73,
      foreignInstitutions: 6.56,
      mutualFunds: 5.57,
    },
  },
  
  // Top Mutual Funds
  topMutualFunds: [
    { name: 'Bank of India Mid & Small Cap Equity & Debt Fund Direct Growth', aum: 4.23 },
    { name: 'ITI Mid Cap Fund Direct Growth', aum: 1.56 },
    { name: 'Bank of India Manufacturing & Infrastructure Fund Direct Growth', aum: 1.23 },
    { name: 'ITI Small Cap Cap Fund Direct Growth', aum: 1.01 },
  ],
  
  // Similar Stocks
  similarStocks: [
    { 
      name: 'Precision Wires India', 
      symbol: 'PRECWIRE',
      marketPrice: 227.19, 
      change: 0.11, 
      changePercent: 0.11,
      peRatio: 37.40,
      week52Low: 150,
      week52High: 250,
      currentPrice: 227.19,
    },
    { 
      name: 'Ram Ratna Wires', 
      symbol: 'RAMRAT',
      marketPrice: 296.85, 
      change: -0.18, 
      changePercent: -0.18,
      peRatio: 37.21,
      week52Low: 200,
      week52High: 350,
      currentPrice: 296.85,
    },
  ],
  
  // Chart Data (for 1D)
  chartData: {
    '1D': [
      { time: '09:15', price: 548.05 },
      { time: '09:30', price: 550.20 },
      { time: '10:00', price: 552.45 },
      { time: '10:30', price: 555.80 },
      { time: '11:00', price: 558.20 },
      { time: '11:30', price: 560.50 },
      { time: '12:00', price: 562.30 },
      { time: '12:30', price: 564.10 },
      { time: '13:00', price: 566.50 },
      { time: '13:30', price: 568.20 },
      { time: '14:00', price: 570.40 },
      { time: '14:30', price: 572.80 },
      { time: '15:00', price: 571.50 },
      { time: '15:15', price: 572.80 },
    ],
  },
};

// Stock Search Data
export const stockSearchData = [
  { symbol: 'HINDCOPPER', name: 'Hindustan Copper', exchange: 'NSE' },
  { symbol: 'TATAPOWER', name: 'Tata Power Co.', exchange: 'NSE' },
  { symbol: 'RELIANCE', name: 'Reliance Industries', exchange: 'NSE' },
  { symbol: 'TCS', name: 'Tata Consultancy', exchange: 'NSE' },
  { symbol: 'HDFCBANK', name: 'HDFC Bank Ltd.', exchange: 'NSE' },
];