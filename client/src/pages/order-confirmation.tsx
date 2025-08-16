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

export default function OrderConfirmation() {
  const [, setLocation] = useLocation();
  const [purchaseData, setPurchaseData] = useState<PurchaseData | null>(null);

  useEffect(() => {
    const storedData = sessionStorage.getItem('pendingPurchase');
    if (storedData) {
      try {
        setPurchaseData(JSON.parse(storedData));
      } catch (error) {
        console.error('Failed to parse purchase data:', error);
        setLocation('/');
      }
    } else {
      setLocation('/');
    }
  }, [setLocation]);

  const handleBack = () => {
    if (purchaseData?.crypto) {
      setLocation(`/crypto/${purchaseData.crypto.id}`);
    } else {
      setLocation('/');
    }
  };

  const handleConfirm = () => {
    setLocation('/bank-details');
  };

  if (!purchaseData) {
    return <div>Loading...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <Card className="shadow-lg">
        <CardContent className="p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="text-primary-600 h-8 w-8" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900" data-testid="confirmation-title">
              Confirm Your Order
            </h1>
            <p className="text-gray-600 mt-2" data-testid="confirmation-subtitle">
              Review your purchase details before proceeding
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-6 mb-8" data-testid="order-details">
            <h3 className="font-semibold mb-4">Order Details</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Cryptocurrency:</span>
                <span className="font-medium" data-testid="confirm-crypto-name">
                  {purchaseData.crypto.name} ({purchaseData.crypto.symbol})
                </span>
              </div>
              <div className="flex justify-between">
                <span>Amount:</span>
                <span className="font-medium">
                  $<span data-testid="confirm-amount">{purchaseData.amount.toFixed(2)}</span>
                </span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Quantity:</span>
                <span className="font-medium" data-testid="confirm-quantity">
                  {purchaseData.quantity.toFixed(8)} {purchaseData.crypto.symbol}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Trading Fee:</span>
                <span className="font-medium">
                  $<span data-testid="confirm-fee">{purchaseData.fee.toFixed(2)}</span>
                </span>
              </div>
              <div className="border-t pt-3 flex justify-between font-semibold text-lg">
                <span>Total Amount:</span>
                <span>
                  $<span data-testid="confirm-total">{purchaseData.total.toFixed(2)}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={handleBack}
              variant="outline"
              className="flex-1"
              data-testid="button-back"
            >
              Back to Edit
            </Button>
            <Button
              onClick={handleConfirm}
              className="flex-1 bg-primary-600 hover:bg-primary-700"
              data-testid="button-confirm-order"
            >
              Confirm Order
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
