import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { formatCurrency, calculateProgressPercentage } from "@/lib/utils";
import { User } from "@shared/schema";
import { Calendar, TrendingUp, Plus, History, Church } from "lucide-react";

export default function Dashboard() {
  const { data: user, isLoading } = useQuery<User>({
    queryKey: ["/api/user"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <Card>
          <CardContent className="p-6 text-center">
            <p className="text-destructive">Failed to load user data</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const progressPercentage = calculateProgressPercentage(user.totalSavings || 0, user.targetAmount || 25000000);
  const remainingAmount = (user.targetAmount || 25000000) - (user.totalSavings || 0);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div 
        className="bg-gradient-to-r from-primary to-green-800 text-white p-6 pt-12"
        data-testid="header-dashboard"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold" data-testid="text-greeting">
              Assalamu'alaikum
            </h1>
            <p className="text-green-100 text-sm" data-testid="text-user-info">
              Ahmad Fauzi - No. {user.memberNumber}
            </p>
          </div>
          <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
            <Church className="text-2xl" data-testid="icon-mosque" />
          </div>
        </div>
        
        {/* Total Saldo */}
        <div className="bg-white bg-opacity-10 rounded-2xl p-4 backdrop-blur-sm">
          <p className="text-green-100 text-sm mb-1">Total Tabungan Umrah</p>
          <h2 className="text-3xl font-bold mb-2" data-testid="text-total-savings">
            {formatCurrency(user.totalSavings || 0)}
          </h2>
          <p className="text-sm text-green-100" data-testid="text-target">
            Target: {formatCurrency(user.targetAmount || 25000000)}
          </p>
        </div>
      </div>

      {/* Progress Section */}
      <div className="p-6">
        <Card className="mb-6 card-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800">Progress Menuju Umrah</h3>
              <span className="text-primary font-bold" data-testid="text-progress-percentage">
                {progressPercentage}%
              </span>
            </div>
            
            {/* Progress Bar */}
            <div className="mb-4">
              <Progress 
                value={progressPercentage} 
                className="h-3"
                data-testid="progress-umrah"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-500">Terkumpul</p>
                <p className="font-semibold text-primary" data-testid="text-collected-amount">
                  {formatCurrency(user.totalSavings || 0)}
                </p>
              </div>
              <div>
                <p className="text-gray-500">Sisa Target</p>
                <p className="font-semibold text-orange-500" data-testid="text-remaining-amount">
                  {formatCurrency(remainingAmount)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-4">
          <Link href="/deposit">
            <Button 
              className="w-full py-6 text-lg font-semibold bg-primary hover:bg-green-800"
              data-testid="button-deposit-now"
            >
              <Plus className="mr-3" />
              Tabung Sekarang
            </Button>
          </Link>
          
          <Link href="/history">
            <Button 
              variant="outline" 
              className="w-full py-4 font-semibold border-2 border-primary text-primary hover:bg-green-50"
              data-testid="button-transaction-history"
            >
              <History className="mr-3" />
              Riwayat Transaksi
            </Button>
          </Link>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 mt-6">
          <Card className="card-shadow">
            <CardContent className="p-4 text-center">
              <Calendar className="text-primary text-2xl mb-2 mx-auto" />
              <p className="text-sm text-gray-500">Tabungan Bulan Ini</p>
              <p className="font-bold text-gray-800" data-testid="text-monthly-savings">
                Rp 2.000.000
              </p>
            </CardContent>
          </Card>
          <Card className="card-shadow">
            <CardContent className="p-4 text-center">
              <TrendingUp className="text-yellow-600 text-2xl mb-2 mx-auto" />
              <p className="text-sm text-gray-500">Rata-rata/Bulan</p>
              <p className="font-bold text-gray-800" data-testid="text-average-monthly">
                Rp 1.750.000
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
