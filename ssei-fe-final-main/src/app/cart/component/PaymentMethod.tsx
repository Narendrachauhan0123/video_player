"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import axios from "axios";

type PaymentMethod = "upi" | "cards" | "netbanking" | "wallet";

const PaymentMethods = () => {
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>("upi");
  const [upiType, setUpiType] = useState<"qr" | "id">("qr");
  const [availableMethods, setAvailableMethods] = useState<PaymentMethod[]>([]);

  useEffect(() => {
    axios
      .get("/next-api/payment-methods") // this is local and bypasses CORS
      .then((res) => {
        setAvailableMethods(res.data.methods);
      })
      .catch((err) => {
        console.error("Error fetching methods:", err);
      });
  }, []);

  return (
    <div className="w-full rounded border border-[#CCCCCC] overflow-hidden bg-[#F1F5F9] shadow-sm">
      {availableMethods.includes("upi") && (
        <div>
          <label
            className="flex border-b border-b-[#CCCCCC] items-center gap-2 p-3 cursor-pointer"
            onClick={() => setSelectedPayment("upi")}
          >
            <input
              type="radio"
              name="payment"
              checked={selectedPayment === "upi"}
              readOnly
            />
            <span className="flex items-center gap-2">UPI</span>
          </label>
          {selectedPayment === "upi" && (
            <div className="bg-white p-4 text-sm">
              <p className="text-color mb-3">How would you like to use UPI?</p>
              <div className="flex rounded bg-[#D3EBFF] p-4 overflow-hidden border-[#CCCCCC]">
                <button
                  onClick={() => setUpiType("qr")}
                  className={`w-1/2 py-2 ${
                    upiType === "qr"
                      ? "bg-white rounded-md font-medium"
                      : "bg-[#D3EBFF]"
                  }`}
                >
                  ✓ QR code
                </button>
                <button
                  onClick={() => setUpiType("id")}
                  className={`w-1/2 py-2 ${
                    upiType === "id"
                      ? "bg-white rounded-md font-medium"
                      : "bg-[#D3EBFF]"
                  }`}
                >
                  UPI ID
                </button>
              </div>

              {upiType === "qr" && (
                <div className="mt-4 text-center">
                  <p className="mb-2">Scan this QR to pay</p>
                  <Image
                    src="/qr-placeholder.png"
                    alt="QR"
                    width={120}
                    height={120}
                    className="mx-auto"
                  />
                </div>
              )}

              {upiType === "id" && (
                <div className="mt-4">
                  <label className="block mb-2">Enter UPI ID</label>
                  <input
                    type="text"
                    placeholder="example@upi"
                    className="w-full border border-gray-300 rounded p-2"
                  />
                  <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded">
                    Pay with UPI
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {availableMethods.includes("cards") && (
        <div>
          <label
            className="flex justify-between border-b border-b-[#CCCCCC] items-center gap-2 p-3 cursor-pointer"
            onClick={() => setSelectedPayment("cards")}
          >
            <div className="flex">
              <input
                type="radio"
                name="payment"
                checked={selectedPayment === "cards"}
                readOnly
              />
              <span className="ml-2 flex items-center gap-2">Cards</span>
            </div>
            <div className="flex gap-2">
              <Image src="/svg/visa.png" alt="Visa" width={40} height={20} />
              <Image src="/master.png" alt="Master" width={40} height={20} />
              <Image src="/rupay.png" alt="RuPay" width={40} height={20} />
            </div>
          </label>
          {selectedPayment === "cards" && (
            <div className="bg-white p-4 text-sm text-gray-600">
              <label className="block mb-2">Card Number</label>
              <input
                type="text"
                placeholder="1234 5678 9012 3456"
                className="w-full border border-gray-300 rounded p-2 mb-3"
              />

              <div className="flex gap-4 mb-3">
                <div className="w-1/2">
                  <label className="block mb-2">Expiry</label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    className="w-full border border-gray-300 rounded p-2"
                  />
                </div>
                <div className="w-1/2">
                  <label className="block mb-2">CVV</label>
                  <input
                    type="password"
                    placeholder="123"
                    className="w-full border border-gray-300 rounded p-2"
                  />
                </div>
              </div>

              <button className="bg-blue-600 text-white px-4 py-2 rounded">
                Pay Now
              </button>
            </div>
          )}
        </div>
      )}

      {availableMethods.includes("netbanking") && (
        <div>
          <label
            className="flex border-b border-b-[#CCCCCC] items-center gap-2 p-3 cursor-pointer"
            onClick={() => setSelectedPayment("netbanking")}
          >
            <input
              type="radio"
              name="payment"
              checked={selectedPayment === "netbanking"}
              readOnly
            />
            <span className="ml-2">Net Banking</span>
          </label>
          {selectedPayment === "netbanking" && (
            <div className="bg-white p-4 text-sm text-gray-600">
              Select your bank from the dropdown below to proceed.
              <select className="mt-2 w-full border border-gray-300 rounded p-2">
                <option>Select Bank</option>
                <option>SBI</option>
                <option>HDFC</option>
                <option>ICICI</option>
                <option>Axis</option>
              </select>
              <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded">
                Continue to Bank
              </button>
            </div>
          )}
        </div>
      )}

      {availableMethods.includes("wallet") && (
        <div>
          <label
            className="flex border-b border-b-[#CCCCCC] items-center gap-2 p-3 cursor-pointer"
            onClick={() => setSelectedPayment("wallet")}
          >
            <input
              type="radio"
              name="payment"
              checked={selectedPayment === "wallet"}
              readOnly
            />
            <span className="ml-2">Mobile Wallets</span>
          </label>
          {selectedPayment === "wallet" && (
            <div className="bg-white p-4 text-sm text-gray-600">
              Choose your preferred wallet
              <div className="mt-3 flex gap-4">
                <Image
                  src="/phonepe.png"
                  alt="PhonePe"
                  width={80}
                  height={40}
                />
                <Image src="/paytm.png" alt="Paytm" width={80} height={40} />
              </div>
              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
                Proceed to Wallet
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PaymentMethods;
