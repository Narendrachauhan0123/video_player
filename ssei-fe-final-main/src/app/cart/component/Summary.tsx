"use client";

import { useState, useEffect } from "react";
import { useCartStore } from "utils/useCartStore";
import { useAuthStore } from "utils/auth";
import { createRazorpayOrder, verifyRazorpayOrder } from "api/course";
import toast from "react-hot-toast";
import Modal from "@components/ModelWrap";
import LoginForm from "../../login/component/LoginForm";
import { useCheckoutStore } from "utils/useCheckoutStore";
import { adminApi } from "api";

const OrderSummary = () => {
  const { item, coupon } = useCartStore();
  const { siteInfo ,token} = useAuthStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isRazorpayLoaded, setIsRazorpayLoaded] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const { formData } = useCheckoutStore();
  // Validate required fields only (addressLine2 is optional)
  const isFormFilled = 
    formData.name &&
    formData.email &&
    formData.countryCode &&
    formData.phoneNumber &&
    formData.addressLine1 &&
    formData.city &&
    formData.state &&
    formData.country &&
    formData.pinCode;

  const RAZORPAY_KEY_ID = "rzp_test_RN6bEiOqlZYbo7";

  // Check if Razorpay script is loaded
  useEffect(() => {
    const checkRazorpay = () => {
      if (typeof window !== 'undefined' && window.Razorpay) {
        setIsRazorpayLoaded(true);
      }
    };

    // Check immediately
    checkRazorpay();

    // If not loaded, check periodically
    if (!isRazorpayLoaded) {
      const interval = setInterval(checkRazorpay, 100);
      const timeout = setTimeout(() => {
        clearInterval(interval);
        if (!isRazorpayLoaded) {
          console.error("Razorpay script failed to load");
        }
      }, 5000);

      return () => {
        clearInterval(interval);
        clearTimeout(timeout);
      };
    }
  }, [isRazorpayLoaded]);

  const handleProceed = async () => {
    if (!item) {
      toast.error("No items in cart");
      return;
    }
    if(!isFormFilled){
      console.log(formData,"FORMDATA", isFormFilled)
      toast.error("Please fill all the fields in the form");
      return;
    }
    try {
      const res = await adminApi.post('/billings', {
        data: {
          name: formData.name,
          email: formData.email,
          countryCode: formData.countryCode,
          phoneNumber: formData.phoneNumber,
          addressLine1: formData.addressLine1,
          addressLine2: formData.addressLine2,
          city: formData.city,
          state: formData.state,
          pinCode: formData.pinCode,
          course_id: String(item.id),
          amount: String(item.price),
          currency: "INR",
          receipt: `rcpt_${Date.now()}`,
        }
      });
      
      console.log(res,"RES")
    }catch(e){
      console.log(e,"ERROR")
    }

    if (!token) {
      setShowLoginModal(true);
      return;
    }

    // Check if Razorpay is loaded
    if (!isRazorpayLoaded) {
      toast.error("Payment system is still loading. Please wait a moment and try again.");
      return;
    }

    try {
      setIsProcessing(true);

      const amount = item.price;
      const currency = "INR";
      const courseId = item.id;
      
      // Pass coupon ID if available
      const createRes = await createRazorpayOrder(courseId, coupon?.name);
      const orderPayload=createRes.order;

      const razorpayOrderId = orderPayload.id;
      console.log(razorpayOrderId);
      const rzp = new window.Razorpay({
        key: RAZORPAY_KEY_ID,
        amount: Math.round(amount * 100),
        currency,
        name: "Course Purchase",
        description: item.name,
        order_id: razorpayOrderId,
        handler: async function (response) {
          try {
              const verifyRes = await verifyRazorpayOrder({
                ...response,
                amount: String(amount),
                currency,
              })
              console.log({verifyRes})

            toast.success("Payment successful and enrollment complete!");
            useCartStore.getState().clearCart();
            window.location.href = "/my-courses";
          } catch (e: unknown) {
            const errorMessage = e instanceof Error ? e.message : "Unknown error";
            console.error("Verification failed:", errorMessage);
            alert("Verification/Capture failed: " + errorMessage);
          } finally {
            setIsProcessing(false);
          }
        },
        prefill: {
          name: siteInfo?.fullname,
          email: siteInfo?.username,
        },
        theme: {
          color: "#002366",
        },
      });

      rzp.on("payment.failed", function (response) {
        console.error("Payment failed:", response.error);
        alert("Payment failed: " + response.error.description);
        setIsProcessing(false);
      });

      rzp.open();
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Unknown error";
      console.error("Payment initiation error:", errorMessage);
      alert("Error initiating payment: " + errorMessage);
      setIsProcessing(false);
    }
  };

  const totalPrice = item?.price || '--';

  return (
    <>
      <div className="bg-blue-50 p-6 rounded-lg">
        <h2 className="text-xl mt-4 font-semibold mb-4">Order summary</h2>
        <div className="text-sm mb-2 flex justify-between">
          <span>Original price</span>
          <span>₹{totalPrice.toLocaleString()}</span>
        </div>
        <div className="text-sm mb-2 flex justify-between">
          <span>Coupon code</span>
          <span>{coupon ? coupon.name : '--'}</span>
        </div>
        <hr className="my-2" />
        <div className="text-base font-semibold flex justify-between mb-6">
          <span>Total ({item ? 1 : 0} course)</span>
          <span>₹{totalPrice.toLocaleString()}</span>
        </div>
        <button
          onClick={handleProceed}
          disabled={isProcessing || !item || !isRazorpayLoaded}
          className="w-full bg-blue-900 text-white font-semibold py-2 rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isProcessing ? "Processing..." : !isRazorpayLoaded ? "Loading Payment System..." : "Proceed"}
        </button>
      </div>

      {/* Login Modal */}
      <Modal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)}>
        <LoginForm onClose={() => setShowLoginModal(false)} redirectTo="stay" />
      </Modal>
    </>
  );
};

export default OrderSummary;