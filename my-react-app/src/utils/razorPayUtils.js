// razorpayPayment.js
export const handleRazorpayPayment = ({
  amount,
  user,
  cartItems,
  onSuccess,
}) => {
  const options = {
    key: "rzp_test_1nHeFsyVF4zUhA",
    amount: amount * 100, // Amount in paise (e.g., ₹500 => 50000)
    currency: "INR",
    name: "FreshRoots",
    description: "Farm Order",
    image: "https://yourdomain.com/logo.png", // Optional: your logo
    handler: function (response) {
      // Called after successful payment
      onSuccess(response);
    },
    prefill: {
      name: user?.name || "Guest",
      email: user?.email || "test@example.com",
    },
    notes: {
      cartItems: JSON.stringify(cartItems),
    },
    theme: {
      color: "#22c55e", // Tailwind green-500
    },
  };

  const rzp = new window.Razorpay(options);
  rzp.open();
};
