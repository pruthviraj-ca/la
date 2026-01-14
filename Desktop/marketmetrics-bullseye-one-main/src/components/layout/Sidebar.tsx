import { Link, useLocation } from 'react-router-dom';
import { TrendingUp, BarChart3, Briefcase, FileText, LineChart, Coins, Star, Newspaper, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Markets', path: '/', icon: TrendingUp },
  { name: '52 Week', path: '/52-week', icon: BarChart3 },
  { name: 'FII/DII', path: '/fii-dii', icon: Briefcase },
  { name: 'IPO', path: '/ipo', icon: FileText },
  { name: 'Options', path: '/options', icon: LineChart },
  { name: 'Gold/Silver', path: '/gold-silver', icon: Coins },
  { name: 'Deals', path: '/deals', icon: FileText },
  { name: 'Watchlist', path: '/watchlist', icon: Star },
  { name: 'News', path: '/news', icon: Newspaper },
];

interface SidebarProps {
  isOpen?: boolean;
  onToggle?: () => void;
}

const Sidebar = ({ isOpen = true, onToggle }: SidebarProps) => {
  const location = useLocation();

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-50 h-screen w-64 bg-primary border-r border-primary-foreground/10 transition-transform duration-300 ease-in-out lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-full flex-col">
          {/* Sidebar Header */}
          <div className="flex h-16 items-center justify-between border-b border-primary-foreground/10 px-4">
            <Button
              variant="ghost"
              size="icon"
              className="text-primary-foreground hover:bg-primary-foreground/10 lg:hidden"
              onClick={onToggle}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary-foreground rounded-full flex items-center justify-center">
                <span className="text-lg">🐂</span>
              </div>
              <span className="text-sm font-bold text-primary-foreground hidden lg:block">
                MarketMetrics
              </span>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 space-y-1 p-4">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-primary-foreground"
                  )}
                  onClick={() => {
                    // Close mobile sidebar on navigation
                    if (window.innerWidth < 1024 && onToggle) {
                      onToggle();
                    }
                  }}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
