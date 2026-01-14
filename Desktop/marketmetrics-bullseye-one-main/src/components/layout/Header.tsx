import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { stockSearchData } from '@/data/mockData';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';

const navItems = [
  { name: 'Markets', path: '/', icon: 'TrendingUp' },
  { name: '52 Week', path: '/52-week', icon: 'BarChart3' },
  { name: 'FII/DII', path: '/fii-dii', icon: 'Briefcase' },
  { name: 'IPO', path: '/ipo', icon: 'FileText' },
  { name: 'Options', path: '/options', icon: 'LineChart' },
  { name: 'Gold/Silver', path: '/gold-silver', icon: 'Coins' },
  { name: 'Deals', path: '/deals', icon: 'FileText' },
  { name: 'Watchlist', path: '/watchlist', icon: 'Star' },
  { name: 'News', path: '/news', icon: 'Newspaper' },
];

interface HeaderProps {
  onMenuToggle?: () => void;
}

const Header = ({ onMenuToggle }: HeaderProps) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const navigate = useNavigate();

  // Handle stock selection
  const handleStockSelect = (symbol: string) => {
    setIsSearchOpen(false);
    navigate(`/stock/${symbol}`);
  };

  // Handle navigation selection
  const handleNavSelect = (path: string) => {
    setIsSearchOpen(false);
    navigate(path);
  };

  // Keyboard shortcut to open search (Cmd/Ctrl + K)
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsSearchOpen((open) => !open);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 bg-background border-b shadow-sm">
        <div className="flex h-16 items-center gap-4 px-4 lg:px-6">
          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={onMenuToggle}
          >
            <Menu className="h-5 w-5" />
          </Button>

          {/* Logo - Desktop */}
          <Link to="/" className="hidden lg:flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-lg">🐂</span>
            </div>
            <span className="text-lg font-bold text-foreground">
              MarketMetrics
            </span>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl">
            <Button
              variant="outline"
              className="relative w-full justify-start text-sm text-muted-foreground bg-background hover:bg-muted"
              onClick={() => setIsSearchOpen(true)}
            >
              <Search className="mr-2 h-4 w-4" />
              <span>Search for Stocks, MFs, Scans and more</span>
              <kbd className="pointer-events-none absolute right-2 hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
                <span className="text-xs">⌘</span>K
              </kbd>
            </Button>
          </div>
        </div>
      </header>

      {/* Command Dialog for Search */}
      <CommandDialog open={isSearchOpen} onOpenChange={setIsSearchOpen}>
        <CommandInput placeholder="Search stocks or navigate..." />
        <CommandList>
          <CommandGroup heading="Stocks">
            {stockSearchData.map((stock) => (
              <CommandItem
                key={stock.symbol}
                value={`${stock.symbol} ${stock.name} ${stock.exchange}`}
                onSelect={() => handleStockSelect(stock.symbol)}
                className="cursor-pointer"
              >
                <div className="flex items-center justify-between w-full">
                  <div className="flex flex-col">
                    <div className="font-semibold">{stock.symbol}</div>
                    <div className="text-sm text-muted-foreground">{stock.name}</div>
                  </div>
                  <div className="text-xs text-muted-foreground">{stock.exchange}</div>
                </div>
              </CommandItem>
            ))}
          </CommandGroup>
          
          <CommandGroup heading="Navigation">
            {navItems.map((item) => (
              <CommandItem
                key={item.path}
                value={item.name}
                onSelect={() => handleNavSelect(item.path)}
                className="cursor-pointer"
              >
                <span>{item.name}</span>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandEmpty>No results found.</CommandEmpty>
        </CommandList>
      </CommandDialog>
    </>
  );
};

export default Header;