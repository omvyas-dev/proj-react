import React from "react";
import axios from "axios";

const PaymentButton = ({ name, email, phone, roomName, guests, nights, amountPerGuest, onSuccess }) => {
  const handlePayment = async () => {
    try {
      const totalAmount = guests * nights * amountPerGuest * 100; // in paise

      // Step 1: create order on backend
      const { data: order } = await axios.post("http://localhost:5000/api/payment/create-order", {
        amount: totalAmount,
      });

      const options = {
        key: "rzp_test_yourKeyHere",
        amount: order.amount,
        currency: "INR",
        name: "Bookify Hotels",
        description: `Booking for ${roomName}`,
        order_id: order.id,
        handler: async function (response) {
          try {
            // Step 2: save booking + send email
            await axios.post("http://localhost:5000/api/payment/save-booking", {
              name,
              email,
              phone,
              roomName,
              guests,
              nights,
              amount: totalAmount / 100,
              paymentId: response.razorpay_payment_id,
            });

            alert("✅ Booking Confirmed! Check your email.");
            onSuccess?.();
          } catch (err) {
            console.error("Error saving booking:", err);
            alert("Booking save failed. Contact support.");
          }
        },
        prefill: { name, email, contact: phone },
        theme: { color: "#0f62fe" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error("Payment failed:", err);
      alert("Payment failed. Try again.");
    }
  };

  return (
    <button
      onClick={handlePayment}
      className="bg-blue-600 text-white py-2 px-5 rounded-lg hover:bg-blue-700 transition"
    >
      Pay Now
    </button>
  );
};

export default PaymentButton;
