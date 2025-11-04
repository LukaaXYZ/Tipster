import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Wallet as WalletIcon, Plus, ArrowUpRight, ArrowDownLeft, CreditCard } from "lucide-react";
import { SiApplepay, SiPaypal } from "react-icons/si";

interface Transaction {
  id: string;
  type: "credit" | "debit";
  amount: number;
  descriptionKey: string;
  date: string;
}

const transactionsData: Transaction[] = [
  { id: "1", type: "credit", amount: 50, descriptionKey: "wallet.fundsAdded", date: "2025-01-20" },
  { id: "2", type: "debit", amount: 10, descriptionKey: "wallet.purchasedSlip", date: "2025-01-19" },
  { id: "3", type: "credit", amount: 52, descriptionKey: "wallet.winningPayout", date: "2025-01-18" },
  { id: "4", type: "debit", amount: 15, descriptionKey: "wallet.purchasedSlip", date: "2025-01-17" },
  { id: "5", type: "credit", amount: 100, descriptionKey: "wallet.fundsAdded", date: "2025-01-15" },
  { id: "6", type: "credit", amount: 120, descriptionKey: "wallet.slipSalesEarnings", date: "2025-01-14" },
];

export default function Wallet() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [balance] = useState(245.50);
  const [addAmount, setAddAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);
  const [isWithdrawDialogOpen, setIsWithdrawDialogOpen] = useState(false);
  const [showCardForm, setShowCardForm] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleAddFunds = () => {
    if (!addAmount || parseFloat(addAmount) <= 0) {
      toast({
        title: t("wallet.invalidAmount"),
        description: t("wallet.enterValidAmount"),
        variant: "destructive",
      });
      return;
    }
    
    // Open payment methods dialog
    setIsPaymentDialogOpen(true);
  };

  const handlePaymentComplete = () => {
    toast({
      title: t("wallet.fundsAddedSuccess"),
      description: `₾${addAmount} ${t("wallet.fundsAddedDesc")}`,
    });
    setIsPaymentDialogOpen(false);
    setAddAmount("");
    console.log("Added funds:", addAmount);
  };

  const handleWithdraw = () => {
    setIsWithdrawDialogOpen(true);
  };

  const handleWithdrawComplete = (method: string) => {
    toast({
      title: t("wallet.withdrawInitiated"),
      description: `₾${withdrawAmount} ${t("wallet.withdrawDesc")} ${method} ${t("wallet.submitted")}`,
    });
    setIsWithdrawDialogOpen(false);
    setWithdrawAmount("");
    console.log("Withdraw requested:", withdrawAmount, method);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <WalletIcon className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold">{t("wallet.title")}</h1>
          </div>

          <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
            <CardContent className="p-8">
              <div className="flex items-end justify-between">
                <div className="space-y-2">
                  <p className="text-primary-foreground/80">{t("wallet.availableBalance")}</p>
                  <p className="text-5xl font-bold" data-testid="text-balance">
                    ₾{balance.toFixed(2)}
                  </p>
                  <p className="text-sm text-primary-foreground/60">
                    {t("wallet.fundsAvailable")}
                  </p>
                </div>
                <Button 
                  variant="outline" 
                  className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                  onClick={handleWithdraw}
                  data-testid="button-withdraw"
                >
                  <ArrowUpRight className="mr-2 h-4 w-4" />
                  {t("wallet.withdraw")}
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold">{t("wallet.addFunds")}</h2>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="amount">{t("wallet.amount")}</Label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-semibold">₾</span>
                    <Input
                      id="amount"
                      type="number"
                      placeholder={t("wallet.enterAmount")}
                      className="pl-9"
                      value={addAmount}
                      onChange={(e) => setAddAmount(e.target.value)}
                      data-testid="input-amount"
                    />
                  </div>
                  <Button onClick={handleAddFunds} data-testid="button-add-funds">
                    <Plus className="mr-2 h-4 w-4" />
                    {t("wallet.add")}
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
                  ₾25
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setAddAmount("50")}
                  data-testid="button-preset-50"
                >
                  ₾50
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setAddAmount("100")}
                  data-testid="button-preset-100"
                >
                  ₾100
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setAddAmount("200")}
                  data-testid="button-preset-200"
                >
                  ₾200
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold">{t("wallet.transactionHistory")}</h2>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {transactionsData.map((transaction) => (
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
                          {t(transaction.descriptionKey)}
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
                        {transaction.type === "credit" ? "+" : "-"}₾{transaction.amount}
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
            <DialogTitle>{t("wallet.dialogAddTitle")} ₾{addAmount}</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 pt-4">
            <p className="text-sm font-medium text-muted-foreground">{t("wallet.selectPayment")}</p>
            
            {/* Apple Pay */}
            <Button 
              className="w-full justify-start bg-black hover:bg-black/90 text-white" 
              size="lg"
              onClick={handlePaymentComplete}
              data-testid="button-pay-apple"
            >
              <SiApplepay className="h-6 w-6 mr-2" />
              <span>{t("wallet.applePayment")}</span>
            </Button>
            
            {/* PayPal */}
            <Button 
              className="w-full justify-start bg-[#0070ba] hover:bg-[#005ea6] text-white" 
              size="lg"
              onClick={handlePaymentComplete}
              data-testid="button-pay-paypal"
            >
              <SiPaypal className="h-5 w-5 mr-2" />
              <span>{t("wallet.paypalPayment")}</span>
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
                <span>{t("wallet.cardPayment")}</span>
              </Button>
              
              {showCardForm && (
                <div className="space-y-3 p-4 border rounded-lg bg-muted/30">
                  <div className="space-y-2">
                    <Label htmlFor="card-number">{t("wallet.cardNumber")}</Label>
                    <Input
                      id="card-number"
                      placeholder={t("wallet.cardNumberPlaceholder")}
                      maxLength={19}
                      data-testid="input-card-number"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label htmlFor="expiry">{t("wallet.expiryDate")}</Label>
                      <Input
                        id="expiry"
                        placeholder={t("wallet.expiryPlaceholder")}
                        maxLength={5}
                        data-testid="input-expiry"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cvv">{t("wallet.cvv")}</Label>
                      <Input
                        id="cvv"
                        placeholder={t("wallet.cvvPlaceholder")}
                        maxLength={4}
                        data-testid="input-cvv"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="card-name">{t("wallet.nameOnCard")}</Label>
                    <Input
                      id="card-name"
                      placeholder={t("wallet.namePlaceholder")}
                      data-testid="input-card-name"
                    />
                  </div>
                  
                  <Button 
                    className="w-full" 
                    size="lg"
                    onClick={handlePaymentComplete}
                    data-testid="button-submit-card"
                  >
                    {t("wallet.completePayment")}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Withdrawal Dialog */}
      <Dialog open={isWithdrawDialogOpen} onOpenChange={setIsWithdrawDialogOpen}>
        <DialogContent className="max-w-md" data-testid="dialog-withdraw">
          <DialogHeader>
            <DialogTitle>{t("wallet.withdrawFunds")}</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="withdraw-amount">{t("wallet.amountToWithdraw")}</Label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-semibold">₾</span>
                  <Input
                    id="withdraw-amount"
                    type="number"
                    placeholder={t("wallet.enterAmount")}
                    className="pl-9 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    data-testid="input-withdraw-amount"
                  />
                </div>
                <Button
                  variant="outline"
                  onClick={() => setWithdrawAmount(balance.toFixed(2))}
                  data-testid="button-max-withdraw"
                >
                  {t("wallet.max")}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                {t("wallet.availableBalanceText")}: ₾{balance.toFixed(2)}
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-medium text-muted-foreground">{t("wallet.selectWithdrawal")}</p>
              
              {/* Bank Transfer */}
              <Button 
                className="w-full justify-start" 
                size="lg"
                variant="default"
                onClick={() => handleWithdrawComplete(t("wallet.bankTransfer"))}
                disabled={!withdrawAmount || parseFloat(withdrawAmount) <= 0}
                data-testid="button-withdraw-bank"
              >
                <CreditCard className="h-5 w-5 mr-2" />
                <span>{t("wallet.bankTransfer")}</span>
              </Button>
              
              {/* PayPal */}
              <Button 
                className="w-full justify-start bg-[#0070ba] hover:bg-[#005ea6] text-white" 
                size="lg"
                onClick={() => handleWithdrawComplete("PayPal")}
                disabled={!withdrawAmount || parseFloat(withdrawAmount) <= 0}
                data-testid="button-withdraw-paypal"
              >
                <SiPaypal className="h-5 w-5 mr-2" />
                <span>PayPal</span>
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
