import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { CreditCard, Lock } from "lucide-react";
import { useAuth } from "@/lib/auth-store";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const bankDetailsSchema = z.object({
  cardholderName: z.string().min(1, "Cardholder name is required"),
  cardNumber: z.string().min(15, "Please enter a valid card number"),
  expiryDate: z.string().regex(/^\d{2}\/\d{2}$/, "Please enter a valid expiry date (MM/YY)"),
  cvv: z.string().min(3, "Please enter a valid CVV"),
  termsAgree: z.boolean().refine(val => val === true, "You must agree to the terms"),
});

type BankDetailsData = z.infer<typeof bankDetailsSchema>;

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

export default function BankDetails() {
  const [, setLocation] = useLocation();
  const [purchaseData, setPurchaseData] = useState<PurchaseData | null>(null);
  const { user } = useAuth();
  const { toast } = useToast();

  const form = useForm<BankDetailsData>({
    resolver: zodResolver(bankDetailsSchema),
    defaultValues: {
      cardholderName: "",
      cardNumber: "",
      expiryDate: "",
      cvv: "",
      termsAgree: false,
    },
  });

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

  const transactionMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("POST", "/api/transactions", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Payment Successful!",
        description: "Your cryptocurrency purchase has been completed successfully.",
      });
      setLocation('/success');
    },
    onError: (error: any) => {
      toast({
        title: "Payment Failed",
        description: error.message || "Failed to process payment",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: BankDetailsData) => {
    if (!purchaseData || !user) return;

    toast({
      title: "Processing Payment",
      description: "Please wait while we process your payment...",
    });

    // Simulate payment processing delay
    setTimeout(() => {
      const transactionData = {
        userId: user.id,
        cryptoId: purchaseData.crypto.id,
        cryptoSymbol: purchaseData.crypto.symbol,
        cryptoName: purchaseData.crypto.name,
        amount: purchaseData.amount,
        quantity: purchaseData.quantity,
        fee: purchaseData.fee,
        totalAmount: purchaseData.total,
        status: "completed",
        cardNumber: data.cardNumber.slice(-4), // Only store last 4 digits
        cardholderName: data.cardholderName,
      };

      transactionMutation.mutate(transactionData);
    }, 2000);
  };

  // Format card number with spaces
  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  // Format expiry date
  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\D/g, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  if (!purchaseData) {
    return <div>Loading...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <Card className="shadow-lg">
        <CardContent className="p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CreditCard className="text-success-600 h-8 w-8" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900" data-testid="payment-title">
              Payment Details
            </h1>
            <p className="text-gray-600 mt-2" data-testid="payment-subtitle">
              Enter your payment information to complete the purchase
            </p>
          </div>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="bank-details-form">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <Label htmlFor="cardholder-name">Cardholder Name</Label>
                <Input
                  id="cardholder-name"
                  placeholder="John Doe"
                  {...form.register("cardholderName")}
                  data-testid="input-cardholder-name"
                />
                {form.formState.errors.cardholderName && (
                  <p className="text-sm text-danger-600 mt-1">{form.formState.errors.cardholderName.message}</p>
                )}
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="card-number">Card Number</Label>
                <Input
                  id="card-number"
                  placeholder="1234 5678 9012 3456"
                  {...form.register("cardNumber", {
                    onChange: (e) => {
                      e.target.value = formatCardNumber(e.target.value);
                    }
                  })}
                  maxLength={19}
                  data-testid="input-card-number"
                />
                {form.formState.errors.cardNumber && (
                  <p className="text-sm text-danger-600 mt-1">{form.formState.errors.cardNumber.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="expiry-date">Expiry Date</Label>
                <Input
                  id="expiry-date"
                  placeholder="MM/YY"
                  {...form.register("expiryDate", {
                    onChange: (e) => {
                      e.target.value = formatExpiryDate(e.target.value);
                    }
                  })}
                  maxLength={5}
                  data-testid="input-expiry-date"
                />
                {form.formState.errors.expiryDate && (
                  <p className="text-sm text-danger-600 mt-1">{form.formState.errors.expiryDate.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="cvv">CVV</Label>
                <Input
                  id="cvv"
                  placeholder="123"
                  {...form.register("cvv")}
                  maxLength={4}
                  data-testid="input-cvv"
                />
                {form.formState.errors.cvv && (
                  <p className="text-sm text-danger-600 mt-1">{form.formState.errors.cvv.message}</p>
                )}
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg" data-testid="payment-summary">
              <h3 className="font-medium mb-3">Payment Summary</h3>
              <div className="flex justify-between text-lg font-semibold">
                <span>Total Amount:</span>
                <span>
                  $<span data-testid="payment-total">{purchaseData.total.toFixed(2)}</span>
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="terms-agree"
                checked={form.watch("termsAgree")}
                onCheckedChange={(checked) => form.setValue("termsAgree", !!checked)}
                data-testid="checkbox-terms"
              />
              <Label htmlFor="terms-agree" className="text-sm text-gray-600">
                I agree to the <a href="#" className="text-primary-600 hover:text-primary-700">Terms of Service</a> and <a href="#" className="text-primary-600 hover:text-primary-700">Privacy Policy</a>
              </Label>
            </div>
            {form.formState.errors.termsAgree && (
              <p className="text-sm text-danger-600">{form.formState.errors.termsAgree.message}</p>
            )}

            <Button
              type="submit"
              className="w-full bg-success-600 hover:bg-success-700"
              disabled={transactionMutation.isPending}
              data-testid="button-confirm-payment"
            >
              <Lock className="mr-2 h-4 w-4" />
              {transactionMutation.isPending ? "Processing..." : "Confirm Payment"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
