import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";

const LoginSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
});

interface LoginDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onLoginSuccess?: (userName: string) => void; // ✅ passes name to header
  onSignupClick?: () => void; // ✅ opens signup dialog
}

export function LoginDialog({
  open,
  onOpenChange,
  onLoginSuccess,
  onSignupClick,
}: LoginDialogProps) {
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: LoginSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const res = await axios.post("http://localhost:5000/api/auth/login", values);

        // Example expected response: { message: "...", user: "John Doe" }
        const userName = res.data.user || values.email;

        // Inform the parent (Header) that login was successful
        onLoginSuccess?.(userName);

        alert(res.data.message + ` Welcome ${userName}!`);
        onOpenChange(false);
      } catch (err: any) {
        alert(err.response?.data?.message || "Login failed");
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md p-6 bg-white rounded-md shadow-md">
        <DialogHeader>
          <DialogTitle>Login</DialogTitle>
          <DialogDescription>
            Enter your email and password to continue
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={formik.handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label>Email</Label>
            <Input
              type="email"
              placeholder="you@example.com"
              {...formik.getFieldProps("email")}
            />
            {formik.touched.email && formik.errors.email && (
              <p className="text-red-500 text-sm">{formik.errors.email}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label>Password</Label>
            <Input
              type="password"
              placeholder="••••••••"
              {...formik.getFieldProps("password")}
            />
            {formik.touched.password && formik.errors.password && (
              <p className="text-red-500 text-sm">{formik.errors.password}</p>
            )}
          </div>

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Logging in..." : "Login"}
          </Button>
        </form>

        {/* 👇 Signup link */}
        <div className="text-center mt-4 text-sm text-muted-foreground">
          Don’t have an account?{" "}
          <button
            type="button"
            onClick={onSignupClick}
            className="text-primary font-medium hover:underline"
          >
            Sign up
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
