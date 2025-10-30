import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Wallet as WalletIcon, Plus, ArrowUpRight, ArrowDownLeft, DollarSign, CreditCard, Minus } from "lucide-react";
import { SiApplepay, SiPaypal } from "react-icons/si";

const transactions = [
  { id: "1", type: "credit", amount: 50, description: "Funds added", date: "2025-01-20" },
  { id: "2", type: "debit", amount: 10, description: "Purchased slip: Lakers Parlay", date: "2025-01-19" },
  { id: "3", type: "credit", amount: 52, description: "Winning slip payout", date: "2025-01-18" },
  { id: "4", type: "debit", amount: 15, description: "Purchased slip: Soccer Treble", date: "2025-01-17" },
  { id: "5", type: "credit", amount: 100, description: "Funds added", date: "2025-01-15" },
  { id: "6", type: "credit", amount: 120, description: "Slip sales earnings", date: "2025-01-14" },
];

export default function Wallet() {
  const { toast } = useToast();
  const [balance] = useState(245.50);
  const [addAmount, setAddAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);
  const [isWithdrawDialogOpen, setIsWithdrawDialogOpen] = useState(false);
  const [showCardForm, setShowCardForm] = useState(false);

  const handleAddFunds = () => {
    if (!addAmount || parseFloat(addAmount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid amount to add",
        variant: "destructive",
      });
      return;
    }
    
    // Open payment methods dialog
    setIsPaymentDialogOpen(true);
  };

  const handlePaymentComplete = () => {
    toast({
      title: "Funds Added",
      description: `$${addAmount} has been added to your wallet`,
    });
    setIsPaymentDialogOpen(false);
    setAddAmount("");
    console.log("Added funds:", addAmount);
  };

  const handleWithdraw = () => {
    if (!withdrawAmount || parseFloat(withdrawAmount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid amount to withdraw",
        variant: "destructive",
      });
      return;
    }
    
    if (parseFloat(withdrawAmount) > balance) {
      toast({
        title: "Insufficient Funds",
        description: "You don't have enough balance to withdraw this amount",
        variant: "destructive",
      });
      return;
    }
    
    // Open withdrawal dialog
    setIsWithdrawDialogOpen(true);
  };

  const handleWithdrawComplete = () => {
    toast({
      title: "Withdrawal Requested",
      description: `$${withdrawAmount} withdrawal has been initiated. Funds will arrive in 2-3 business days.`,
    });
    setIsWithdrawDialogOpen(false);
    setWithdrawAmount("");
    console.log("Withdrew funds:", withdrawAmount);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <WalletIcon className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold">Wallet</h1>
          </div>

          <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
            <CardContent className="p-8">
              <div className="space-y-2">
                <p className="text-primary-foreground/80">Available Balance</p>
                <p className="text-5xl font-bold" data-testid="text-balance">
                  ${balance.toFixed(2)}
                </p>
                <p className="text-sm text-primary-foreground/60">
                  Funds available for purchases and withdrawals
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold">Add Funds</h2>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="amount">Amount</Label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="amount"
                      type="number"
                      placeholder="Enter amount"
                      className="pl-9"
                      value={addAmount}
                      onChange={(e) => setAddAmount(e.target.value)}
                      data-testid="input-amount"
                    />
                  </div>
                  <Button onClick={handleAddFunds} data-testid="button-add-funds">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Funds
                  </Button>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setAddAmount("25")}
                  data-testid="button-preset-25"
                >
                  $25
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setAddAmount("50")}
                  data-testid="button-preset-50"
                >
                  $50
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setAddAmount("100")}
                  data-testid="button-preset-100"
                >
                  $100
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setAddAmount("200")}
                  data-testid="button-preset-200"
                >
                  $200
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold">Withdraw Funds</h2>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="withdraw-amount">Amount</Label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="withdraw-amount"
                      type="number"
                      placeholder="Enter amount"
                      className="pl-9"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                      data-testid="input-withdraw-amount"
                    />
                  </div>
                  <Button onClick={handleWithdraw} variant="outline" data-testid="button-withdraw">
                    <Minus className="mr-2 h-4 w-4" />
                    Withdraw
                  </Button>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setWithdrawAmount("25")}
                  data-testid="button-withdraw-preset-25"
                >
                  $25
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setWithdrawAmount("50")}
                  data-testid="button-withdraw-preset-50"
                >
                  $50
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setWithdrawAmount("100")}
                  data-testid="button-withdraw-preset-100"
                >
                  $100
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setWithdrawAmount("200")}
                  data-testid="button-withdraw-preset-200"
                >
                  $200
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold">Transaction History</h2>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {transactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between p-4 border rounded-md hover-elevate"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`rounded-full p-2 ${
                        transaction.type === "credit"
                          ? "bg-green-500/10"
                          : "bg-red-500/10"
                      }`}>
                        {transaction.type === "credit" ? (
                          <ArrowDownLeft className="h-4 w-4 text-green-600" />
                        ) : (
                          <ArrowUpRight className="h-4 w-4 text-red-600" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium" data-testid={`text-transaction-${transaction.id}`}>
                          {transaction.description}
                        </p>
                        <p className="text-sm text-muted-foreground">{transaction.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-lg font-bold ${
                        transaction.type === "credit"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}>
                        {transaction.type === "credit" ? "+" : "-"}${transaction.amount}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      
      <Footer />

      {/* Payment Methods Dialog */}
      <Dialog open={isPaymentDialogOpen} onOpenChange={(open) => {
        setIsPaymentDialogOpen(open);
        if (!open) setShowCardForm(false); // Reset card form when dialog closes
      }}>
        <DialogContent className="max-w-md" data-testid="dialog-payment-methods">
          <DialogHeader>
            <DialogTitle>Add ${addAmount}</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 pt-4">
            <p className="text-sm font-medium text-muted-foreground">Select Payment Method</p>
            
            {/* Apple Pay */}
            <Button 
              className="w-full justify-start bg-black hover:bg-black/90 text-white" 
              size="lg"
              onClick={handlePaymentComplete}
              data-testid="button-pay-apple"
            >
              <SiApplepay className="h-6 w-6 mr-2" />
              <span>Pay with Apple Pay</span>
            </Button>
            
            {/* PayPal */}
            <Button 
              className="w-full justify-start bg-[#0070ba] hover:bg-[#005ea6] text-white" 
              size="lg"
              onClick={handlePaymentComplete}
              data-testid="button-pay-paypal"
            >
              <SiPaypal className="h-5 w-5 mr-2" />
              <span>Pay with PayPal</span>
            </Button>
            
            {/* Credit/Debit Card */}
            <div className="space-y-3">
              <Button 
                className="w-full justify-start" 
                size="lg"
                variant={showCardForm ? "secondary" : "default"}
                onClick={() => setShowCardForm(!showCardForm)}
                data-testid="button-pay-card"
              >
                <CreditCard className="h-5 w-5 mr-2" />
                <span>Pay with Card</span>
              </Button>
              
              {showCardForm && (
                <div className="space-y-3 p-4 border rounded-lg bg-muted/30">
                  <div className="space-y-2">
                    <Label htmlFor="card-number">Card Number</Label>
                    <Input
                      id="card-number"
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      data-testid="input-card-number"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label htmlFor="expiry">Expiry Date</Label>
                      <Input
                        id="expiry"
                        placeholder="MM/YY"
                        maxLength={5}
                        data-testid="input-expiry"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cvv">CVV</Label>
                      <Input
                        id="cvv"
                        placeholder="123"
                        maxLength={4}
                        data-testid="input-cvv"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="card-name">Name on Card</Label>
                    <Input
                      id="card-name"
                      placeholder="John Doe"
                      data-testid="input-card-name"
                    />
                  </div>
                  
                  <Button 
                    className="w-full" 
                    size="lg"
                    onClick={handlePaymentComplete}
                    data-testid="button-submit-card"
                  >
                    Complete Payment
                  </Button>
                </div>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Withdrawal Dialog */}
      <Dialog open={isWithdrawDialogOpen} onOpenChange={setIsWithdrawDialogOpen}>
        <DialogContent className="max-w-md" data-testid="dialog-withdrawal">
          <DialogHeader>
            <DialogTitle>Withdraw ${withdrawAmount}</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 pt-4">
            <p className="text-sm font-medium text-muted-foreground">Select Withdrawal Method</p>
            
            {/* Bank Account */}
            <Button 
              className="w-full justify-start" 
              size="lg"
              onClick={handleWithdrawComplete}
              data-testid="button-withdraw-bank"
            >
              <CreditCard className="h-5 w-5 mr-2" />
              <span>Bank Account</span>
            </Button>
            
            {/* PayPal */}
            <Button 
              className="w-full justify-start bg-[#0070ba] hover:bg-[#005ea6] text-white" 
              size="lg"
              onClick={handleWithdrawComplete}
              data-testid="button-withdraw-paypal"
            >
              <SiPaypal className="h-5 w-5 mr-2" />
              <span>PayPal</span>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
