import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatCurrency, copyToClipboard } from "@/lib/utils";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Copy, Upload, TriangleAlert } from "lucide-react";

export default function Payment() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [transactionId, setTransactionId] = useState<string>("");
  const [transferAmount, setTransferAmount] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(24 * 3600 - 15 * 60); // 23:45:00

  const createTransactionMutation = useMutation({
    mutationFn: async (amount: number) => {
      const response = await apiRequest("POST", "/api/transactions", { amount });
      return response.json();
    },
    onSuccess: (data) => {
      setTransactionId(data.id);
      setTransferAmount(data.totalTransfer);
      sessionStorage.setItem("transactionId", data.id);
      sessionStorage.setItem("transferAmount", data.totalTransfer.toString());
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Gagal membuat transaksi. Silakan coba lagi.",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    const amount = sessionStorage.getItem("depositAmount");
    if (!amount) {
      setLocation("/deposit");
      return;
    }

    createTransactionMutation.mutate(parseInt(amount));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleCopyAmount = async () => {
    try {
      await copyToClipboard(transferAmount.toString());
      toast({
        title: "Berhasil",
        description: "Nominal berhasil disalin!",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Gagal menyalin nominal",
        variant: "destructive",
      });
    }
  };

  const handleCopyAccountNumber = async () => {
    try {
      await copyToClipboard("7001234567890");
      toast({
        title: "Berhasil",
        description: "Nomor rekening berhasil disalin!",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Gagal menyalin nomor rekening",
        variant: "destructive",
      });
    }
  };

  if (createTransactionMutation.isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-green-800 text-white p-6 pt-12">
        <div className="flex items-center mb-4">
          <Button
            variant="ghost"
            size="sm"
            className="mr-4 p-2 rounded-full hover:bg-white hover:bg-opacity-20 text-white"
            onClick={() => setLocation("/deposit")}
            data-testid="button-back"
          >
            <ArrowLeft />
          </Button>
          <h1 className="text-xl font-bold">Instruksi Pembayaran</h1>
        </div>
      </div>

      <div className="p-6">
        {/* Transfer Amount */}
        <Card className="mb-6 card-shadow">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-gray-500 mb-2">Jumlah Transfer</p>
            <h2 className="text-3xl font-bold text-primary mb-2" data-testid="text-transfer-amount">
              {formatCurrency(transferAmount)}
            </h2>
            <p className="text-sm text-orange-500 flex items-center justify-center">
              <TriangleAlert className="w-4 h-4 mr-1" />
              Transfer dengan nominal EXACT ini
            </p>
            <Button
              onClick={handleCopyAmount}
              variant="outline"
              className="mt-3 bg-green-50 text-primary border-primary hover:bg-primary hover:text-white"
              data-testid="button-copy-amount"
            >
              <Copy className="w-4 h-4 mr-1" />
              Salin Nominal
            </Button>
          </CardContent>
        </Card>

        {/* Bank Details */}
        <Card className="mb-6 card-shadow">
          <CardContent className="p-6">
            <h3 className="font-semibold text-gray-800 mb-4">Transfer ke Rekening</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <p className="text-sm text-gray-500">Bank</p>
                  <p className="font-semibold" data-testid="text-bank-name">Bank Syariah Indonesia</p>
                </div>
                <div className="w-12 h-8 bg-primary rounded flex items-center justify-center">
                  <span className="text-white text-xs font-bold">BSI</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <p className="text-sm text-gray-500">Nomor Rekening</p>
                  <p className="font-semibold font-mono" data-testid="text-account-number">7001234567890</p>
                </div>
                <Button
                  onClick={handleCopyAccountNumber}
                  size="sm"
                  className="bg-primary text-white hover:bg-green-800"
                  data-testid="button-copy-account"
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <p className="text-sm text-gray-500">Atas Nama</p>
                  <p className="font-semibold" data-testid="text-account-name">Yayasan SemuaMampuUmrah</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Timer */}
        <Card className="mb-6 bg-orange-50 border border-orange-200">
          <CardContent className="p-4 text-center">
            <p className="text-sm text-orange-700 mb-2">Batas Waktu Pembayaran</p>
            <div className="text-2xl font-bold text-orange-600" data-testid="text-countdown">
              {formatTime(timeLeft)}
            </div>
          </CardContent>
        </Card>

        {/* Upload Button */}
        <Button
          onClick={() => setLocation("/upload")}
          className="w-full py-4 px-6 font-semibold text-lg bg-primary hover:bg-green-800 mb-6"
          data-testid="button-upload-receipt"
        >
          <Upload className="mr-3" />
          Sudah Transfer? Upload Bukti
        </Button>

        {/* Steps */}
        <Card className="card-shadow">
          <CardContent className="p-4">
            <h4 className="font-semibold text-gray-800 mb-3">Langkah-langkah:</h4>
            <ol className="text-sm text-gray-700 space-y-2">
              <li className="flex items-start">
                <span className="bg-primary text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mr-3 mt-0.5">
                  1
                </span>
                Buka aplikasi mobile banking
              </li>
              <li className="flex items-start">
                <span className="bg-primary text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mr-3 mt-0.5">
                  2
                </span>
                Transfer sesuai nominal exact di atas
              </li>
              <li className="flex items-start">
                <span className="bg-primary text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mr-3 mt-0.5">
                  3
                </span>
                Screenshot/foto bukti transfer
              </li>
              <li className="flex items-start">
                <span className="bg-primary text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mr-3 mt-0.5">
                  4
                </span>
                Kembali ke sini dan upload bukti
              </li>
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
