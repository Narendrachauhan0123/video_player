import HeaderWithMarquee from "@components/nav-marque"
import Footer from "@components/footer"
import { getMarque } from "api/home"

export default async function RefundPolicyPage() {
  const marque = await getMarque();
  return (
    <div>
      <HeaderWithMarquee marque={marque} />
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8 md:p-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Refund &amp; Cancellation Policy</h1>
        
        <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">REFUND &amp; CANCELLATION POLICY</h2>
            <p>
              Purchase once made on ssei.co.in can not be cancelled, refunded, assigned or re-assigned to any one else by the purchaser. Cancellation can be made only and only on account of delivery failure by the seller within 15 days from the committed date of shipment.
            </p>
          </section>

        </div>
      </div>
    </div>
    <Footer />
    </div>
  );
}

