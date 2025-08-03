import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatCurrencyInput, parseFormattedNumber } from "@/lib/utils";
import { ArrowLeft, Info } from "lucide-react";

const PRESET_AMOUNTS = [100000, 250000, 500000, 1000000];

export default function Deposit() {
  const [, setLocation] = useLocation();
  const [selectedAmount, setSelectedAmount] = useState<number>(0);
  const [customAmount, setCustomAmount] = useState<string>("");

  const handlePresetAmount = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount("");
  };

  const handleCustomAmountChange = (value: string) => {
    const formatted = formatCurrencyInput(value);
    setCustomAmount(formatted);
    setSelectedAmount(parseFormattedNumber(formatted));
  };

  const handleContinue = () => {
    if (selectedAmount >= 50000) {
      // Store amount in sessionStorage for next screen
      sessionStorage.setItem("depositAmount", selectedAmount.toString());
      setLocation("/payment");
    }
  };

  const isValidAmount = selectedAmount >= 50000;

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
          <h1 className="text-xl font-bold">Tambah Tabungan</h1>
        </div>
      </div>

      <div className="p-6">
        {/* Amount Selection */}
        <Card className="mb-6 card-shadow">
          <CardContent className="p-6">
            <h3 className="font-semibold text-gray-800 mb-4">Pilih Jumlah Tabungan</h3>
            
            {/* Amount Chips */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {PRESET_AMOUNTS.map((amount) => (
                <Button
                  key={amount}
                  variant={selectedAmount === amount ? "default" : "outline"}
                  className={`py-3 px-4 font-semibold transition-all ${
                    selectedAmount === amount
                      ? "bg-primary text-white"
                      : "bg-green-50 text-primary border-primary hover:bg-primary hover:text-white"
                  }`}
                  onClick={() => handlePresetAmount(amount)}
                  data-testid={`button-amount-${amount}`}
                >
                  Rp {new Intl.NumberFormat("id-ID").format(amount)}
                </Button>
              ))}
            </div>

            {/* Manual Input */}
            <div className="mb-6">
              <Label className="block text-sm font-medium text-gray-700 mb-2">
                Atau masukkan jumlah lain:
              </Label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">
                  Rp
                </span>
                <Input
                  type="text"
                  value={customAmount}
                  onChange={(e) => handleCustomAmountChange(e.target.value)}
                  className="pl-12 pr-4 py-3 text-lg"
                  placeholder="0"
                  data-testid="input-custom-amount"
                />
              </div>
            </div>

            {/* Continue Button */}
            <Button
              onClick={handleContinue}
              disabled={!isValidAmount}
              className={`w-full py-4 px-6 font-semibold text-lg transition-all ${
                isValidAmount
                  ? "bg-primary hover:bg-green-800 text-white"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
              data-testid="button-continue"
            >
              Lanjutkan
            </Button>
          </CardContent>
        </Card>

        {/* Info Box */}
        <Card className="bg-green-50 border border-primary">
          <CardContent className="p-4 flex items-start">
            <Info className="text-primary mt-1 mr-3 flex-shrink-0" />
            <div className="text-sm">
              <p className="font-semibold text-green-800 mb-1">Informasi Penting:</p>
              <ul className="text-gray-700 space-y-1">
                <li>• Minimum tabungan Rp 50.000</li>
                <li>• Transfer akan mendapat kode unik 3 digit</li>
                <li>• Verifikasi dalam 1x24 jam</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
