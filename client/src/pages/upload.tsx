import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatDate } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import SuccessModal from "@/components/success-modal";
import LoadingOverlay from "@/components/loading-overlay";
import { ArrowLeft, CloudUpload, Trash2, NotebookPen, Info } from "lucide-react";

export default function Upload() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const transactionId = sessionStorage.getItem("transactionId");
  const transferAmount = parseInt(sessionStorage.getItem("transferAmount") || "0");
  const depositAmount = parseInt(sessionStorage.getItem("depositAmount") || "0");

  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("receipt", file);
      
      const response = await fetch(`/api/transactions/${transactionId}/receipt`, {
        method: "POST",
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error("Upload failed");
      }
      
      return response.json();
    },
    onSuccess: () => {
      setShowSuccessModal(true);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Gagal mengupload bukti transfer. Silakan coba lagi.",
        variant: "destructive",
      });
    },
  });

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "Error",
        description: "Ukuran file terlalu besar. Maksimal 5MB.",
        variant: "destructive",
      });
      return;
    }

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast({
        title: "Error",
        description: "File harus berupa gambar.",
        variant: "destructive",
      });
      return;
    }

    setSelectedFile(file);
    
    // Create preview URL
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreviewUrl(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = () => {
    if (!selectedFile) return;
    uploadMutation.mutate(selectedFile);
  };

  const handleCloseSuccessModal = () => {
    setShowSuccessModal(false);
    // Clear session storage
    sessionStorage.removeItem("transactionId");
    sessionStorage.removeItem("transferAmount");
    sessionStorage.removeItem("depositAmount");
    setLocation("/");
  };

  const uniqueCode = transferAmount - depositAmount;

  useEffect(() => {
    if (!transactionId || !transferAmount) {
      setLocation("/deposit");
    }
  }, [transactionId, transferAmount, setLocation]);

  return (
    <>
      <div className="min-h-screen">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-green-800 text-white p-6 pt-12">
          <div className="flex items-center mb-4">
            <Button
              variant="ghost"
              size="sm"
              className="mr-4 p-2 rounded-full hover:bg-white hover:bg-opacity-20 text-white"
              onClick={() => setLocation("/payment")}
              data-testid="button-back"
            >
              <ArrowLeft />
            </Button>
            <h1 className="text-xl font-bold">Upload Bukti Transfer</h1>
          </div>
        </div>

        <div className="p-6">
          {/* Upload Area */}
          <Card className="mb-6 card-shadow">
            <CardContent className="p-6">
              <h3 className="font-semibold text-gray-800 mb-4">Upload Bukti Pembayaran</h3>
              
              {!previewUrl ? (
                /* Upload Zone */
                <div
                  className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-primary transition-all cursor-pointer"
                  onClick={() => fileInputRef.current?.click()}
                  data-testid="upload-zone"
                >
                  <CloudUpload className="text-4xl text-gray-400 mb-3 mx-auto" />
                  <p className="text-gray-600 mb-2">Klik untuk pilih foto</p>
                  <p className="text-sm text-gray-500">atau ambil dari kamera</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileSelect}
                    data-testid="input-file"
                  />
                </div>
              ) : (
                /* Preview Area */
                <div className="space-y-3" data-testid="preview-area">
                  <img
                    src={previewUrl}
                    alt="Preview"
                    className="w-full h-64 object-cover rounded-xl"
                    data-testid="img-preview"
                  />
                  <Button
                    onClick={handleRemoveImage}
                    variant="destructive"
                    size="sm"
                    data-testid="button-remove-image"
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Hapus gambar
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Transaction Details */}
          <Card className="mb-6 card-shadow">
            <CardContent className="p-6">
              <h3 className="font-semibold text-gray-800 mb-4">Detail Transaksi</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Jumlah Tabungan:</span>
                  <span className="font-semibold" data-testid="text-deposit-amount">
                    {formatCurrency(depositAmount)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Kode Unik:</span>
                  <span className="font-semibold" data-testid="text-unique-code">
                    {uniqueCode}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Total Transfer:</span>
                  <span className="font-semibold text-primary" data-testid="text-total-transfer">
                    {formatCurrency(transferAmount)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Waktu:</span>
                  <span className="font-semibold" data-testid="text-transaction-time">
                    {formatDate(new Date())}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <Button
            onClick={handleSubmit}
            disabled={!selectedFile || uploadMutation.isPending}
            className={`w-full py-4 px-6 font-semibold text-lg transition-all mb-4 ${
              selectedFile && !uploadMutation.isPending
                ? "bg-primary hover:bg-green-800 text-white"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
            data-testid="button-submit"
          >
            <NotebookPen className="mr-3" />
            Kirim Bukti Transfer
          </Button>

          {/* Info */}
          <Card className="bg-green-50 border border-primary">
            <CardContent className="p-4 flex items-start">
              <Info className="text-primary mt-1 mr-3 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-semibold text-green-800 mb-1">Tips Upload:</p>
                <ul className="text-gray-700 space-y-1">
                  <li>• Pastikan foto jelas dan tidak blur</li>
                  <li>• Semua informasi terlihat lengkap</li>
                  <li>• Format JPG, PNG maksimal 5MB</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <SuccessModal 
        isOpen={showSuccessModal} 
        onClose={handleCloseSuccessModal} 
      />
      
      <LoadingOverlay isVisible={uploadMutation.isPending} />
    </>
  );
}
