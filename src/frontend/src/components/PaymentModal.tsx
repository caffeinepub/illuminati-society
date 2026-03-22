import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertCircle,
  CheckCircle,
  Copy,
  Loader2,
  Upload,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { useSubmitMembership } from "../hooks/useQueries";

const PLANS = [
  { id: "adept", name: "Adept's Path", price: "₹399" },
  { id: "inner", name: "Inner Circle Path", price: "₹699" },
  { id: "ultimate", name: "Ultimate Membership", price: "₹1,999" },
  { id: "supreme", name: "Supreme Membership", price: "₹6,666" },
];

const UPI_ID = "iyi@ptyes";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultPlan?: string;
}

export default function PaymentModal({
  isOpen,
  onClose,
  defaultPlan,
}: PaymentModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [plan, setPlan] = useState(defaultPlan || "Adept's Path");
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { mutateAsync: submitMembership, isPending } = useSubmitMembership();

  const selectedPlan = PLANS.find((p) => p.name === plan) || PLANS[0];

  const handleFileChange = (file: File) => {
    setScreenshot(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file?.type.startsWith("image/")) {
      handleFileChange(file);
    }
  };

  const handleCopyUPI = () => {
    navigator.clipboard.writeText(UPI_ID);
    toast.success("UPI ID copied!");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!screenshot) return;
    try {
      await submitMembership({
        name,
        email,
        phone,
        plan,
        screenshotFile: screenshot,
      });
      onClose();
      toast.success(
        "Your application has been received! Our team will contact you shortly with your confirmation.",
        { duration: 6000 },
      );
      setName("");
      setEmail("");
      setPhone("");
      setScreenshot(null);
      setPreviewUrl(null);
    } catch {
      toast.error("Submission failed. Please try again.");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          data-ocid="payment.modal"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg p-6 md:p-8"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            style={{
              background: "oklch(0.10 0 0)",
              border: "1px solid oklch(0.72 0.12 85 / 50%)",
            }}
          >
            {/* Close */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 text-muted-foreground hover:text-gold transition-colors"
              data-ocid="payment.close_button"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="mb-6">
              <h2 className="font-cinzel text-2xl text-gradient-gold font-bold">
                Complete Your Membership
              </h2>
              <p className="text-muted-foreground mt-1 text-sm">
                {selectedPlan.name} —{" "}
                <span className="text-gold font-semibold">
                  {selectedPlan.price}
                </span>
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Personal Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label className="text-muted-foreground text-xs uppercase tracking-wider">
                    Full Name
                  </Label>
                  <Input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="bg-white/5 border-gold/30 focus:border-gold text-foreground placeholder:text-muted-foreground"
                    data-ocid="payment.input"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-muted-foreground text-xs uppercase tracking-wider">
                    Email Address
                  </Label>
                  <Input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="bg-white/5 border-gold/30 focus:border-gold text-foreground placeholder:text-muted-foreground"
                    data-ocid="payment.input"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-muted-foreground text-xs uppercase tracking-wider">
                    Phone Number
                  </Label>
                  <Input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    className="bg-white/5 border-gold/30 focus:border-gold text-foreground placeholder:text-muted-foreground"
                    data-ocid="payment.input"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-muted-foreground text-xs uppercase tracking-wider">
                    Membership Plan
                  </Label>
                  <Select value={plan} onValueChange={setPlan}>
                    <SelectTrigger
                      className="bg-white/5 border-gold/30 text-foreground"
                      data-ocid="payment.select"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[oklch(0.12_0_0)] border-gold/30">
                      {PLANS.map((p) => (
                        <SelectItem
                          key={p.id}
                          value={p.name}
                          className="text-foreground hover:text-gold focus:text-gold"
                        >
                          {p.name} — {p.price}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* UPI Payment */}
              <div
                className="rounded-lg p-5 space-y-4"
                style={{
                  background: "oklch(0.13 0 0)",
                  border: "1px solid oklch(0.72 0.12 85 / 20%)",
                }}
              >
                <h3 className="font-cinzel text-gold text-sm uppercase tracking-widest">
                  UPI Payment
                </h3>
                <p className="text-muted-foreground text-sm">
                  Complete payment via UPI, then upload your screenshot below.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 items-start">
                  {/* UPI ID */}
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                      UPI ID
                    </p>
                    <button
                      type="button"
                      className="w-full flex items-center gap-2 rounded px-4 py-3 cursor-pointer group text-left"
                      style={{
                        background: "oklch(0.10 0 0)",
                        border: "1px solid oklch(0.72 0.12 85 / 40%)",
                      }}
                      onClick={handleCopyUPI}
                    >
                      <span className="text-gold font-mono font-semibold tracking-wider flex-1">
                        {UPI_ID}
                      </span>
                      <Copy className="w-4 h-4 text-muted-foreground group-hover:text-gold transition-colors" />
                    </button>
                    <p className="text-xs text-muted-foreground mt-1">
                      Click to copy
                    </p>
                  </div>

                  {/* QR placeholder */}
                  <div
                    className="flex flex-col items-center justify-center rounded p-4"
                    style={{
                      background: "oklch(0.10 0 0)",
                      border: "1px solid oklch(0.72 0.12 85 / 30%)",
                    }}
                  >
                    <img
                      src="/assets/uploads/IMG_3378-1-1.jpeg"
                      alt="UPI QR Code"
                      className="w-[200px] h-[200px] object-contain rounded mb-2"
                    />
                    <p className="text-xs text-muted-foreground text-center">
                      Scan QR Code
                    </p>
                    <p className="text-xs text-gold font-mono mt-1">{UPI_ID}</p>
                  </div>
                </div>
              </div>

              {/* Screenshot Upload */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-muted-foreground text-xs uppercase tracking-wider">
                    Payment Screenshot *
                  </Label>
                </div>

                {/* Required notice */}
                <div
                  className="flex items-start gap-2 rounded-md px-3 py-2.5"
                  style={{
                    background: "oklch(0.72 0.12 85 / 8%)",
                    border: "1px solid oklch(0.72 0.12 85 / 30%)",
                  }}
                >
                  <AlertCircle className="w-3.5 h-3.5 text-gold mt-0.5 shrink-0" />
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: "oklch(0.78 0.11 85)" }}
                  >
                    <span className="font-semibold">
                      Payment proof is required.
                    </span>{" "}
                    Your application cannot be submitted without a screenshot of
                    your UPI payment.
                  </p>
                </div>

                <label
                  htmlFor="screenshot-upload"
                  className={`block relative rounded-lg border-2 border-dashed p-6 text-center cursor-pointer transition-all ${
                    isDragging
                      ? "border-gold bg-gold/10"
                      : "border-gold/30 hover:border-gold/60 hover:bg-white/5"
                  }`}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  data-ocid="payment.dropzone"
                >
                  <input
                    id="screenshot-upload"
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleFileChange(f);
                    }}
                    data-ocid="payment.upload_button"
                  />
                  {previewUrl ? (
                    <div className="space-y-2">
                      <img
                        src={previewUrl}
                        alt="Screenshot preview"
                        className="max-h-32 mx-auto rounded object-contain"
                      />
                      <p className="text-green-400 text-sm flex items-center justify-center gap-1">
                        <CheckCircle className="w-4 h-4" /> Screenshot uploaded
                        successfully
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Click to replace
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Upload className="w-10 h-10 text-gold/60 mx-auto" />
                      <p className="text-muted-foreground text-sm">
                        Drag & drop or click to upload payment screenshot
                      </p>
                      <p className="text-xs text-muted-foreground">
                        PNG, JPG, WEBP supported
                      </p>
                    </div>
                  )}
                </label>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                disabled={!screenshot || isPending}
                className="w-full py-6 font-cinzel text-sm uppercase tracking-widest font-bold text-black animate-shimmer-btn disabled:opacity-40 disabled:cursor-not-allowed"
                style={{
                  background: !screenshot ? undefined : "oklch(0.72 0.12 85)",
                }}
                data-ocid="payment.submit_button"
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                    Submitting...
                  </>
                ) : (
                  "Submit Application"
                )}
              </Button>

              {!screenshot && (
                <p
                  className="text-center text-xs text-muted-foreground"
                  data-ocid="payment.error_state"
                >
                  Upload your payment screenshot above to enable submission
                </p>
              )}
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
