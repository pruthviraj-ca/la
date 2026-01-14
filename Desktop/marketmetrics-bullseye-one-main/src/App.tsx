import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Week52 from "./pages/Week52";
import FiiDii from "./pages/FiiDii";
import IPO from "./pages/IPO";
import Options from "./pages/Options";
import GoldSilver from "./pages/GoldSilver";
import Deals from "./pages/Deals";
import Watchlist from "./pages/Watchlist";
import News from "./pages/News";
import StockDetail from "./pages/StockDetail";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/52-week" element={<Week52 />} />
          <Route path="/fii-dii" element={<FiiDii />} />
          <Route path="/ipo" element={<IPO />} />
          <Route path="/options" element={<Options />} />
          <Route path="/gold-silver" element={<GoldSilver />} />
          <Route path="/deals" element={<Deals />} />
          <Route path="/watchlist" element={<Watchlist />} />
          <Route path="/news" element={<News />} />
          <Route path="/stock/:symbol" element={<StockDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;