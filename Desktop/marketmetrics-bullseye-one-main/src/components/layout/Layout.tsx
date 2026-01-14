import { ReactNode, useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      <div className="lg:pl-64">
        <Header onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
        <main className="container mx-auto px-4 py-6">
          {children}
        </main>
        <footer className="bg-primary text-primary-foreground py-6 mt-12">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🐂</span>
                <span className="font-bold">MarketMetrics</span>
              </div>
              <p className="text-sm text-primary-foreground/70">
                © 2024 MarketMetrics. All rights reserved. Data is for informational purposes only.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Layout;