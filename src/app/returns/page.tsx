export default function ReturnsPage() {
  return (
    <div className="py-8">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-4xl font-display font-bold text-brand-brown mb-8">Return & Refund Policy</h1>
        <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 space-y-6 text-gray-600">
          <div>
            <h2 className="text-xl font-bold text-brand-brown mb-2">Return Eligibility</h2>
            <p>You may request a return if:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>The product is damaged during delivery</li>
              <li>The product is expired</li>
              <li>You received the wrong product</li>
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-bold text-brand-brown mb-2">Return Process</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Contact us within 24 hours of delivery</li>
              <li>Provide photos of the damaged/expired product</li>
              <li>Our team will verify and arrange replacement or refund</li>
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-bold text-brand-brown mb-2">Refund</h2>
            <p>Refunds are processed within 5-7 business days after approval. Refunds are made via the original payment method.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-brand-brown mb-2">Non-Returnable Items</h2>
            <p>Opened or used products cannot be returned unless they are defective or expired.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-brand-brown mb-2">Contact</h2>
            <p>To initiate a return, please call us or email info@baghabari.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
