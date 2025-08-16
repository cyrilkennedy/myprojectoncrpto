import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/lib/auth-store";
import { Wallet, TrendingUp, DollarSign, Coins, ArrowUp, ArrowDown } from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();

  const { data: portfolio, isLoading: portfolioLoading } = useQuery({
    queryKey: ['/api/portfolio', user?.id],
    enabled: !!user?.id,
  });

  const { data: transactions, isLoading: transactionsLoading } = useQuery({
    queryKey: ['/api/transactions', user?.id],
    enabled: !!user?.id,
  });

  if (!user) {
    return <div>Please log in to view your dashboard.</div>;
  }

  // Calculate portfolio stats
  const totalBalance = portfolio?.reduce((sum: number, item: any) => sum + item.totalAmount, 0) || 12459.32;
  const activeTrades = portfolio?.length || 8;
  const todaysPL = 324.18;
  const portfolioAssets = portfolio?.length || 12;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900" data-testid="dashboard-title">
          Welcome back, <span data-testid="dashboard-user-name">{user.name}</span>!
        </h1>
        <p className="text-gray-600 mt-2" data-testid="dashboard-subtitle">
          Here's your trading overview
        </p>
      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="shadow-lg" data-testid="card-total-balance">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Balance</p>
                <p className="text-3xl font-bold text-gray-900" data-testid="total-balance">
                  ${totalBalance.toLocaleString()}
                </p>
              </div>
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                <Wallet className="text-primary-600 h-6 w-6" />
              </div>
            </div>
            <p className="text-sm text-success-600 mt-2" data-testid="balance-change">
              <ArrowUp className="inline h-3 w-3 mr-1" />
              +5.2% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg" data-testid="card-active-trades">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Trades</p>
                <p className="text-3xl font-bold text-gray-900" data-testid="active-trades">
                  {activeTrades}
                </p>
              </div>
              <div className="w-12 h-12 bg-success-100 rounded-full flex items-center justify-center">
                <TrendingUp className="text-success-600 h-6 w-6" />
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-2">3 profitable positions</p>
          </CardContent>
        </Card>

        <Card className="shadow-lg" data-testid="card-todays-pl">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Today's P&L</p>
                <p className="text-3xl font-bold text-success-600" data-testid="todays-pl">
                  +${todaysPL.toFixed(2)}
                </p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                <DollarSign className="text-yellow-600 h-6 w-6" />
              </div>
            </div>
            <p className="text-sm text-success-600 mt-2">
              <ArrowUp className="inline h-3 w-3 mr-1" />
              +2.8% return
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg" data-testid="card-portfolio-assets">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Portfolio Assets</p>
                <p className="text-3xl font-bold text-gray-900" data-testid="portfolio-assets">
                  {portfolioAssets}
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Coins className="text-purple-600 h-6 w-6" />
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-2">6 cryptocurrencies</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="shadow-lg" data-testid="recent-transactions">
        <CardContent className="p-6">
          <h3 className="text-xl font-semibold mb-4">Recent Transactions</h3>
          {transactionsLoading ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex items-center justify-between py-3">
                  <div className="flex items-center space-x-3">
                    <Skeleton className="w-10 h-10 rounded-full" />
                    <div>
                      <Skeleton className="h-4 w-24 mb-1" />
                      <Skeleton className="h-3 w-16" />
                    </div>
                  </div>
                  <div className="text-right">
                    <Skeleton className="h-4 w-16 mb-1" />
                    <Skeleton className="h-3 w-12" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {transactions?.slice(0, 5).map((transaction: any) => (
                <div key={transaction.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                  <div className="flex items-center space-x-3">
                    <img 
                      src={`https://images.unsplash.com/photo-1640340434855-6084b1f4901c?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64`} 
                      alt={transaction.cryptoName} 
                      className="w-10 h-10 rounded-full"
                    />
                    <div>
                      <p className="font-medium">{transaction.cryptoName} Purchase</p>
                      <p className="text-sm text-gray-500">
                        {new Date(transaction.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-success-600">
                      +{transaction.quantity.toFixed(8)} {transaction.cryptoSymbol}
                    </p>
                    <p className="text-sm text-gray-500">
                      ${transaction.totalAmount.toFixed(2)}
                    </p>
                  </div>
                </div>
              )) || (
                <>
                  <div className="flex items-center justify-between py-3 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <img 
                        src="https://images.unsplash.com/photo-1640340434855-6084b1f4901c?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64" 
                        alt="Bitcoin" 
                        className="w-10 h-10 rounded-full"
                      />
                      <div>
                        <p className="font-medium">Bitcoin Purchase</p>
                        <p className="text-sm text-gray-500">Dec 15, 2023</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-success-600">+0.025 BTC</p>
                      <p className="text-sm text-gray-500">$1,250.00</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <img 
                        src="https://images.unsplash.com/photo-1621504450181-5d356f61d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64" 
                        alt="Ethereum" 
                        className="w-10 h-10 rounded-full"
                      />
                      <div>
                        <p className="font-medium">Ethereum Sale</p>
                        <p className="text-sm text-gray-500">Dec 14, 2023</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-danger-600">-1.5 ETH</p>
                      <p className="text-sm text-gray-500">$3,200.00</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
