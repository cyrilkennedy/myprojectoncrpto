import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

interface PurchaseData {
  crypto: {
    id: string;
    name: string;
    symbol: string;
    price: number;
  };
  amount: number;
  quantity: number;
  fee: number;
  total: number;
  orderType: string;
}

export default function Success() {
  const [, setLocation] = useLocation();
  const [purchaseData, setPurchaseData] = useState<PurchaseData | null>(null);
  const [transactionId] = useState(`TXN-${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')}-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`);

  useEffect(() => {
    const storedData = sessionStorage.getItem('pendingPurchase');
    if (storedData) {
      try {
        setPurchaseData(JSON.parse(storedData));
        // Clear the stored purchase data
        sessionStorage.removeItem('pendingPurchase');
      } catch (error) {
        console.error('Failed to parse purchase data:', error);
      }
    }
  }, []);

  const handleViewDashboard = () => {
    setLocation('/dashboard');
  };

  const handleContinueTrading = () => {
    setLocation('/');
  };

  const currentDate = new Date().toLocaleString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <Card className="shadow-lg">
        <CardContent className="p-8 text-center">
          <div className="w-20 h-20 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="text-success-600 h-12 w-12" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4" data-testid="success-title">
            Payment Successful!
          </h1>
          <p className="text-lg text-gray-600 mb-8" data-testid="success-subtitle">
            Your cryptocurrency purchase has been completed successfully.
          </p>

          <div className="bg-gray-50 rounded-lg p-6 mb-8" data-testid="transaction-receipt">
            <h3 className="font-semibold mb-4">Transaction Receipt</h3>
            <div className="space-y-3 text-left">
              <div className="flex justify-between">
                <span>Transaction ID:</span>
                <span className="font-mono text-sm" data-testid="receipt-transaction-id">
                  {transactionId}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Date:</span>
                <span data-testid="receipt-date">{currentDate}</span>
              </div>
              {purchaseData && (
                <>
                  <div className="flex justify-between">
                    <span>Cryptocurrency:</span>
                    <span className="font-medium" data-testid="receipt-crypto">
                      {purchaseData.crypto.name} ({purchaseData.crypto.symbol})
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Quantity:</span>
                    <span className="font-medium" data-testid="receipt-quantity">
                      {purchaseData.quantity.toFixed(8)} {purchaseData.crypto.symbol}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Amount Paid:</span>
                    <span className="font-medium">
                      $<span data-testid="receipt-amount">{purchaseData.total.toFixed(2)}</span>
                    </span>
                  </div>
                </>
              )}
              <div className="flex justify-between">
                <span>Status:</span>
                <span className="text-success-600 font-medium" data-testid="receipt-status">
                  Completed
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={handleViewDashboard}
              className="flex-1 bg-primary-600 hover:bg-primary-700"
              data-testid="button-view-dashboard"
            >
              View Dashboard
            </Button>
            <Button
              onClick={handleContinueTrading}
              variant="outline"
              className="flex-1"
              data-testid="button-continue-trading"
            >
              Continue Trading
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
