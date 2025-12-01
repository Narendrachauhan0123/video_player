"use client";

import CheckoutForm from "./CheckoutForm";
import OrderSummary from "./Summary";

export default function PurchaseOrder() {
  return (
    <div className="container mb-10 grid gap-6 grid-cols-3 mx-auto">
      <div className="col-span-2 pr-5 ">
        <CheckoutForm />
      </div>
      <OrderSummary />
    </div>
  );
}
