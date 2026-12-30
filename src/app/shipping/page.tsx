export default function ShippingPage() {
  return (
    <div className="py-8">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-4xl font-display font-bold text-brand-brown mb-8">Shipping Policy</h1>
        <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 space-y-6 text-gray-600">
          <div>
            <h2 className="text-xl font-bold text-brand-brown mb-2">Delivery Areas</h2>
            <p>We deliver to all areas within Bangladesh. Currently, we do not offer international shipping.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-brand-brown mb-2">Delivery Time</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Inside Dhaka:</strong> 1-2 business days</li>
              <li><strong>Outside Dhaka:</strong> 3-5 business days</li>
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-bold text-brand-brown mb-2">Delivery Charges</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Inside Dhaka:</strong> ৳80</li>
              <li><strong>Outside Dhaka:</strong> ৳130</li>
              <li><strong>Free Delivery:</strong> On orders above ৳1000 (Inside Dhaka)</li>
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-bold text-brand-brown mb-2">Order Tracking</h2>
            <p>After placing your order, you will receive a phone call for confirmation. Our delivery partner will contact you before delivery.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
