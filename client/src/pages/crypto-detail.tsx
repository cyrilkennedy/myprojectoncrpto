import { useState, useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cryptoData, CryptoData } from "@/lib/crypto-data";
import { useAuth } from "@/lib/auth-store";

const purchaseSchema = z.object({
  amount: z.number().min(10, "Minimum purchase amount is $10"),
  orderType: z.string().min(1, "Please select an order type"),
});

type PurchaseData = z.infer<typeof purchaseSchema>;

export default function CryptoDetail() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const [crypto, setCrypto] = useState<CryptoData | null>(null);
  const [estimatedQuantity, setEstimatedQuantity] = useState(0);
  const [summaryAmount, setSummaryAmount] = useState(0);
  const [summaryFee, setSummaryFee] = useState(0);
  const [summaryTotal, setSummaryTotal] = useState(0);

  const form = useForm<PurchaseData>({
    resolver: zodResolver(purchaseSchema),
    defaultValues: { amount: 0, orderType: "market" },
  });

  useEffect(() => {
    const cryptoId = params.id;
    const foundCrypto = cryptoData.find(c => c.id === cryptoId);
    if (foundCrypto) {
      setCrypto(foundCrypto);
    }
  }, [params.id]);

  const watchAmount = form.watch("amount");

  useEffect(() => {
    if (crypto && watchAmount > 0) {
      const amount = Number(watchAmount);
      const fee = amount * 0.005; // 0.5% fee
      const total = amount + fee;
      const quantity = amount / crypto.price;

      setEstimatedQuantity(quantity);
      setSummaryAmount(amount);
      setSummaryFee(fee);
      setSummaryTotal(total);
    } else {
      setEstimatedQuantity(0);
      setSummaryAmount(0);
      setSummaryFee(0);
      setSummaryTotal(0);
    }
  }, [watchAmount, crypto]);

  const onSubmit = (data: PurchaseData) => {
    // Store the purchase data in sessionStorage for the confirmation page
    const purchaseData = {
      crypto,
      amount: data.amount,
      quantity: estimatedQuantity,
      fee: summaryFee,
      total: summaryTotal,
      orderType: data.orderType,
    };
    sessionStorage.setItem('pendingPurchase', JSON.stringify(purchaseData));
    setLocation('/order-confirmation');
  };

  if (!crypto) {
    return <div>Cryptocurrency not found</div>;
  }

  if (!user) {
    return <div>Please log in to view this page</div>;
  }

  const isPositive = crypto.change >= 0;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <Card className="shadow-lg overflow-hidden">
        {/* Crypto Header */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-8">
          <div className="flex items-center space-x-6">
            <img 
              src={crypto.image} 
              alt={crypto.name} 
              className="w-20 h-20 rounded-full"
              data-testid="detail-crypto-logo"
            />
            <div>
              <h1 className="text-3xl font-bold" data-testid="detail-crypto-name">
                {crypto.name}
              </h1>
              <p className="text-xl opacity-90" data-testid="detail-crypto-symbol">
                {crypto.symbol}
              </p>
              <p className="text-2xl font-semibold mt-2">
                $<span data-testid="detail-crypto-price">{crypto.price.toLocaleString()}</span>
                <span 
                  className={`text-sm ml-2 ${isPositive ? 'text-success-200' : 'text-danger-200'}`}
                  data-testid="detail-crypto-change"
                >
                  {isPositive ? '+' : ''}{crypto.change}%
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Purchase Form */}
        <CardContent className="p-8">
          <h2 className="text-2xl font-semibold mb-6">Purchase Cryptocurrency</h2>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="purchase-form">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="amount">Amount (USD)</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="0.00"
                    min="10"
                    step="0.01"
                    className="pl-8"
                    {...form.register("amount", { valueAsNumber: true })}
                    data-testid="input-amount"
                  />
                </div>
                {form.formState.errors.amount && (
                  <p className="text-sm text-danger-600 mt-1">{form.formState.errors.amount.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="estimated-quantity">Estimated Quantity</Label>
                <Input
                  id="estimated-quantity"
                  readOnly
                  className="bg-gray-50"
                  value={estimatedQuantity.toFixed(8)}
                  data-testid="estimated-quantity"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="order-type">Order Type</Label>
              <Select onValueChange={(value) => form.setValue("orderType", value)} defaultValue="market" data-testid="select-order-type">
                <SelectTrigger>
                  <SelectValue placeholder="Select order type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="market">Market Order (Instant)</SelectItem>
                  <SelectItem value="limit">Limit Order</SelectItem>
                </SelectContent>
              </Select>
              {form.formState.errors.orderType && (
                <p className="text-sm text-danger-600 mt-1">{form.formState.errors.orderType.message}</p>
              )}
            </div>

            <div className="bg-gray-50 p-6 rounded-lg" data-testid="order-summary">
              <h3 className="font-medium mb-3">Order Summary</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Amount:</span>
                  <span>$<span data-testid="summary-amount">{summaryAmount.toFixed(2)}</span></span>
                </div>
                <div className="flex justify-between">
                  <span>Trading Fee (0.5%):</span>
                  <span>$<span data-testid="summary-fee">{summaryFee.toFixed(2)}</span></span>
                </div>
                <div className="border-t pt-2 font-semibold flex justify-between">
                  <span>Total:</span>
                  <span>$<span data-testid="summary-total">{summaryTotal.toFixed(2)}</span></span>
                </div>
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full bg-primary-600 hover:bg-primary-700"
              data-testid="button-proceed"
            >
              Proceed to Checkout
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
