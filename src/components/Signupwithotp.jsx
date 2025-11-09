import { useState } from "react";
import axios from "axios";

export default function OTPExample() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1); // 1 = send OTP, 2 = verify OTP
  const [message, setMessage] = useState("");

  const sendOTP = async () => {
    try {
      await axios.post("http://localhost:5000/api/send-otp", { email });
      setStep(2);
      setMessage("OTP sent to your email!");
    } catch (err) {
      console.error(err);
      setMessage("Failed to send OTP");
    }
  };

  const verifyOTP = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/verify-otp", { email, otp });
      setMessage(res.data.message);
    } catch (err: any) {
      console.error(err);
      setMessage(err.response?.data?.message || "Invalid OTP");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow">
      {step === 1 && (
        <>
          <h2 className="text-xl mb-2">Enter your email</h2>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="border p-2 w-full mb-4"
          />
          <button onClick={sendOTP} className="bg-blue-600 text-white px-4 py-2 rounded">
            Send OTP
          </button>
        </>
      )}

      {step === 2 && (
        <>
          <h2 className="text-xl mb-2">Enter OTP</h2>
          <input
            type="number"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="6-digit OTP"
            className="border p-2 w-full mb-4"
          />
          <button onClick={verifyOTP} className="bg-green-600 text-white px-4 py-2 rounded">
            Verify OTP
          </button>
        </>
      )}

      {message && <p className="mt-4 text-center text-red-500">{message}</p>}
    </div>
  );
}
