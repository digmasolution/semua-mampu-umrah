import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Transaction } from "@shared/schema";
import { ArrowLeft, Check, Clock } from "lucide-react";

export default function History() {
  const [, setLocation] = useLocation();

  const { data: transactions, isLoading } = useQuery<Transaction[]>({
    queryKey: ["/api/transactions"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const verifiedCount = transactions?.filter(tx => tx.status === "verified").length || 0;
  const pendingCount = transactions?.filter(tx => tx.status === "pending").length || 0;
  const totalCount = transactions?.length || 0;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-green-800 text-white p-6 pt-12">
        <div className="flex items-center mb-4">
          <Button
            variant="ghost"
            size="sm"
            className="mr-4 p-2 rounded-full hover:bg-white hover:bg-opacity-20 text-white"
            onClick={() => setLocation("/")}
            data-testid="button-back"
          >
            <ArrowLeft />
          </Button>
          <h1 className="text-xl font-bold">Riwayat Transaksi</h1>
        </div>
      </div>

      <div className="p-6">
        {/* Summary Card */}
        <Card className="mb-6 card-shadow">
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-1">Total Transaksi</p>
              <h3 className="text-2xl font-bold text-primary mb-3" data-testid="text-total-transactions">
                {totalCount} Transaksi
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Berhasil</p>
                  <p className="font-semibold text-green-600" data-testid="text-verified-count">
                    {verifiedCount}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500">Pending</p>
                  <p className="font-semibold text-orange-500" data-testid="text-pending-count">
                    {pendingCount}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Transaction List */}
        <div className="space-y-4">
          {transactions && transactions.length > 0 ? (
            transactions.map((transaction) => (
              <Card key={transaction.id} className="card-shadow" data-testid={`transaction-${transaction.id}`}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${
                        transaction.status === "verified" 
                          ? "bg-green-100" 
                          : "bg-orange-100"
                      }`}>
                        {transaction.status === "verified" ? (
                          <Check className="text-green-600" />
                        ) : (
                          <Clock className="text-orange-600" />
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">
                          {transaction.status === "verified" ? "Tabungan Berhasil" : "Menunggu Verifikasi"}
                        </p>
                        <p className="text-sm text-gray-500" data-testid={`text-date-${transaction.id}`}>
                          {formatDate(transaction.createdAt!)}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold ${
                        transaction.status === "verified" ? "text-primary" : "text-orange-600"
                      }`} data-testid={`text-amount-${transaction.id}`}>
                        +{formatCurrency(transaction.amount)}
                      </p>
                      <p className={`text-xs ${
                        transaction.status === "verified" ? "text-green-600" : "text-orange-600"
                      }`} data-testid={`text-status-${transaction.id}`}>
                        {transaction.status === "verified" ? "Verified" : "Pending"}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="card-shadow">
              <CardContent className="p-8 text-center">
                <p className="text-gray-500" data-testid="text-no-transactions">
                  Belum ada transaksi
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        {transactions && transactions.length > 0 && (
          <Button 
            className="w-full mt-6 bg-white text-primary border border-primary hover:bg-green-50"
            data-testid="button-load-more"
          >
            Muat Lebih Banyak
          </Button>
        )}
      </div>
    </div>
  );
}
