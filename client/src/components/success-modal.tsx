import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SuccessModal({ isOpen, onClose }: SuccessModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-sm mx-6 rounded-2xl" data-testid="modal-success">
        <div className="text-center p-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="text-2xl text-green-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2" data-testid="text-success-title">
            Bukti Transfer Terkirim!
          </h3>
          <p className="text-gray-600 mb-6" data-testid="text-success-description">
            Saldo akan diperbarui setelah diverifikasi oleh admin dalam 1x24 jam.
          </p>
          <Button 
            onClick={onClose}
            className="w-full bg-primary text-white hover:bg-green-800"
            data-testid="button-back-dashboard"
          >
            Kembali ke Dashboard
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
