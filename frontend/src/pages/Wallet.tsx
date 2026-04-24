import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { 
  Wallet as WalletIcon, 
  Plus, 
  ArrowUpRight, 
  ArrowDownRight,
  Send,
  Download,
  CreditCard,
  History,
  Loader2,
  IndianRupee,
  RefreshCw
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useWallet } from '@/contexts/WalletContext';
import { toast } from 'sonner';

const WalletPage = () => {
  const { user } = useAuth();
  const { balance, transactions, isLoading, addMoney, withdrawMoney, refreshWallet } = useWallet();
  const isManager = user?.role === 'mess_manager';
  
  const [addMoneyDialogOpen, setAddMoneyDialogOpen] = useState(false);
  const [withdrawDialogOpen, setWithdrawDialogOpen] = useState(false);
  const [amount, setAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleAddMoney = async () => {
    const amountNum = parseInt(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    
    setIsProcessing(true);
    
    const success = await addMoney(amountNum);
    
    setIsProcessing(false);
    setAddMoneyDialogOpen(false);
    setAmount('');
    
    if (success) {
      toast.success(`₹${amountNum} added to wallet!`);
    } else {
      toast.error('Failed to add money. Please try again.');
    }
  };

  const handleWithdraw = async () => {
    const amountNum = parseInt(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    
    if (amountNum > balance) {
      toast.error('Insufficient balance');
      return;
    }
    
    setIsProcessing(true);
    
    const success = await withdrawMoney(amountNum);
    
    setIsProcessing(false);
    setWithdrawDialogOpen(false);
    setAmount('');
    
    if (success) {
      toast.success(`₹${amountNum} withdrawn to bank!`);
    } else {
      toast.error('Failed to withdraw. Please try again.');
    }
  };

  const quickAmounts = [100, 200, 500, 1000, 2000];

  // Get last add transaction date
  const lastAddTransaction = transactions.find(t => t.type === 'add');

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 pb-20 lg:pb-0">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">
              {isManager ? 'Wallet & Payments' : 'Wallet'}
            </h1>
            <p className="text-muted-foreground">
              {isManager ? 'Manage your earnings and withdrawals' : 'Manage your meal payments'}
            </p>
          </div>
          <Button variant="outline" size="icon" onClick={refreshWallet}>
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>

        {/* Balance Card */}
        <Card className="gradient-primary text-primary-foreground shadow-elevated glow overflow-hidden">
          <CardContent className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <p className="text-primary-foreground/80 text-sm font-medium">
                  {isManager ? 'Total Earnings' : 'Available Balance'}
                </p>
                <p className="text-4xl md:text-5xl font-bold mt-2">₹{balance.toLocaleString()}</p>
                <p className="text-primary-foreground/70 text-sm mt-1">
                  {lastAddTransaction 
                    ? `Last added: ₹${lastAddTransaction.amount} on ${lastAddTransaction.date}`
                    : 'No recent transactions'
                  }
                </p>
              </div>
              <div className="flex gap-3">
                {isManager ? (
                  <>
                    <Button 
                      variant="secondary" 
                      className="gap-2"
                      onClick={() => setWithdrawDialogOpen(true)}
                    >
                      <Download className="h-4 w-4" />
                      Withdraw
                    </Button>
                    <Button variant="secondary" className="gap-2">
                      <History className="h-4 w-4" />
                      History
                    </Button>
                  </>
                ) : (
                  <>
                    <Button 
                      variant="secondary" 
                      className="gap-2"
                      onClick={() => setAddMoneyDialogOpen(true)}
                    >
                      <Plus className="h-4 w-4" />
                      Add Money
                    </Button>
                    <Button variant="secondary" className="gap-2">
                      <Send className="h-4 w-4" />
                      Pay
                    </Button>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Plus, label: 'Add Money', color: 'bg-success/10 text-success', action: () => setAddMoneyDialogOpen(true) },
            { icon: CreditCard, label: 'Link Bank', color: 'bg-primary/10 text-primary', action: () => toast.info('Bank linking coming soon!') },
            { icon: History, label: 'Transactions', color: 'bg-accent/10 text-accent', action: () => {} },
            { icon: Download, label: 'Withdraw', color: 'bg-muted text-muted-foreground', action: () => setWithdrawDialogOpen(true) },
          ].map((action) => (
            <Card 
              key={action.label} 
              className="cursor-pointer hover:shadow-soft transition-shadow"
              onClick={action.action}
            >
              <CardContent className="p-4 flex flex-col items-center gap-3">
                <div className={`p-3 rounded-xl ${action.color}`}>
                  <action.icon className="h-5 w-5" />
                </div>
                <p className="text-sm font-medium text-center">{action.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Transaction History */}
        <Card className="shadow-soft">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>Your payment and top-up history</CardDescription>
              </div>
              <Badge variant="secondary">{transactions.length} transactions</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {transactions.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <WalletIcon className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No transactions yet</p>
                </div>
              ) : (
                transactions.map((tx) => (
                  <div 
                    key={tx.id} 
                    className="flex items-center justify-between py-3 border-b border-border last:border-0"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-lg ${
                        tx.amount > 0 
                          ? 'bg-success/10' 
                          : 'bg-destructive/10'
                      }`}>
                        {tx.amount > 0 ? (
                          <ArrowDownRight className="h-4 w-4 text-success" />
                        ) : (
                          <ArrowUpRight className="h-4 w-4 text-destructive" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{tx.description}</p>
                        <p className="text-xs text-muted-foreground">{tx.date} • {tx.time}</p>
                        {tx.orderId && (
                          <p className="text-xs text-primary">Order: {tx.orderId}</p>
                        )}
                      </div>
                    </div>
                    <div className={`font-semibold ${
                      tx.amount > 0 ? 'text-success' : 'text-foreground'
                    }`}>
                      {tx.amount > 0 ? '+' : ''}₹{Math.abs(tx.amount)}
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Money Dialog */}
      <Dialog open={addMoneyDialogOpen} onOpenChange={setAddMoneyDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5 text-primary" />
              Add Money to Wallet
            </DialogTitle>
            <DialogDescription>
              Add funds to your Yumify wallet
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            {/* Amount Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Enter Amount</label>
              <div className="relative">
                <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="number"
                  placeholder="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="pl-9 text-lg font-semibold"
                />
              </div>
            </div>

            {/* Quick Amount Buttons */}
            <div className="flex flex-wrap gap-2">
              {quickAmounts.map((amt) => (
                <Button
                  key={amt}
                  variant="outline"
                  size="sm"
                  onClick={() => setAmount(amt.toString())}
                  className={amount === amt.toString() ? 'border-primary bg-primary/5' : ''}
                >
                  ₹{amt}
                </Button>
              ))}
            </div>

            {/* Pay Button */}
            <Button 
              className="w-full gradient-primary text-primary-foreground"
              onClick={handleAddMoney}
              disabled={isProcessing || !amount}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4 mr-2" />
                  Add ₹{amount || '0'}
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Withdraw Dialog */}
      <Dialog open={withdrawDialogOpen} onOpenChange={setWithdrawDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Download className="h-5 w-5 text-primary" />
              Withdraw to Bank
            </DialogTitle>
            <DialogDescription>
              Available balance: ₹{balance.toLocaleString()}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            {/* Amount Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Enter Amount</label>
              <div className="relative">
                <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="number"
                  placeholder="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="pl-9 text-lg font-semibold"
                  max={balance}
                />
              </div>
              {parseInt(amount) > balance && (
                <p className="text-xs text-destructive">Insufficient balance</p>
              )}
            </div>

            {/* Withdraw Button */}
            <Button 
              className="w-full gradient-primary text-primary-foreground"
              onClick={handleWithdraw}
              disabled={isProcessing || !amount || parseInt(amount) > balance}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Download className="h-4 w-4 mr-2" />
                  Withdraw ₹{amount || '0'}
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default WalletPage;
