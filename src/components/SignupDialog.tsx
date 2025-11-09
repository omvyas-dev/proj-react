import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Mail, Lock, User } from "lucide-react";
import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";

// ✅ Signup validation schema (existing)
const SignupSchema = Yup.object({
  full_name: Yup.string()
    .min(3, "Full name must be at least 3 characters")
    .required("Full name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .matches(/^\S*$/, "Password cannot contain spaces")
    .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
    .matches(/[a-z]/, "Password must contain at least one lowercase letter")
    .matches(/[0-9]/, "Password must contain at least one number")
    .matches(/[!@#$%^&*(),.?":{}|<>]/, "Password must contain at least one special character")
    .required("Password is required"),
});

interface SignupDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SignupDialog({ open, onOpenChange }: SignupDialogProps) {
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1 = email, 2 = otp, 3 = password
  const [otp, setOtp] = useState("");

  // ✅ Formik for validation (keep existing login validation)
  const formik = useFormik({
    initialValues: { full_name: "", email: "", password: "" },
    validationSchema: SignupSchema,
    onSubmit: async (values) => {
      if (step !== 3) return; // only submit after OTP verified
      setLoading(true);
      try {
        const response = await axios.post("http://localhost:5000/api/auth/signup", values);
        alert(response.data?.message || "Account created successfully!");
        onOpenChange(false);
      } catch (error: any) {
        alert(error.response?.data?.message || error.message || "Signup failed");
        console.error("Signup Error:", error);
      } finally {
        setLoading(false);
      }
    },
  });

  // ======================
  // 🔹 Send OTP
  // ======================
  const sendOtp = async () => {
    if (!formik.values.email) {
      alert("Please enter your email first.");
      return;
    }
    try {
      setLoading(true);
      await axios.post("http://localhost:5000/api/otp/send", { email: formik.values.email });
      alert("OTP sent successfully to your email!");
      setStep(2);
    } catch (error: any) {
      alert(error.response?.data?.error || "Failed to send OTP");
      console.error("Send OTP Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // ======================
  // 🔹 Verify OTP
  // ======================
  const verifyOtp = async () => {
    if (!otp) {
      alert("Please enter your OTP");
      return;
    }
    try {
      setLoading(true);
      await axios.post("http://localhost:5000/api/otp/verify", {
        email: formik.values.email,
        otp,
      });
      alert("OTP verified successfully!");
      setStep(3); // move to password step
    } catch (error: any) {
      alert(error.response?.data?.error || "Invalid OTP");
      console.error("Verify OTP Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create an Account</DialogTitle>
          <DialogDescription>
            Join Grand Vista Hotel for exclusive offers and fast booking
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={formik.handleSubmit} className="space-y-4">
          {/* Step 1: Email + Name */}
          {step === 1 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="full_name">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="full_name"
                    name="full_name"
                    placeholder="John Doe"
                    className={`pl-10 ${formik.touched.full_name && formik.errors.full_name ? "border-red-500" : ""}`}
                    value={formik.values.full_name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                </div>
                {formik.touched.full_name && formik.errors.full_name && (
                  <p className="text-red-500 text-sm">{formik.errors.full_name}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    className={`pl-10 ${formik.touched.email && formik.errors.email ? "border-red-500" : ""}`}
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                </div>
                {formik.touched.email && formik.errors.email && (
                  <p className="text-red-500 text-sm">{formik.errors.email}</p>
                )}
              </div>

              <Button type="button" onClick={sendOtp} className="w-full" disabled={loading}>
                {loading ? "Sending OTP..." : "Send OTP"}
              </Button>
            </>
          )}

          {/* Step 2: OTP */}
          {step === 2 && (
            <div className="space-y-2">
              <Label htmlFor="otp">Enter OTP</Label>
              <Input
                id="otp"
                type="text"
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
              <div className="flex gap-2">
                <Button type="button" onClick={verifyOtp} className="w-full" disabled={loading}>
                  {loading ? "Verifying..." : "Verify OTP"}
                </Button>
                <Button type="button" onClick={sendOtp} variant="outline">
                  Resend OTP
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Password */}
          {step === 3 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    className={`pl-10 ${formik.touched.password && formik.errors.password ? "border-red-500" : ""}`}
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                </div>
                {formik.touched.password && formik.errors.password && (
                  <p className="text-red-500 text-sm">{formik.errors.password}</p>
                )}
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Creating Account..." : "Sign Up"}
              </Button>
            </>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}
