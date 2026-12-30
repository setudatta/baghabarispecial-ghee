export default function TermsPage() {
  return (
    <div className="py-8">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-4xl font-display font-bold text-brand-brown mb-8">Terms & Conditions</h1>
        <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 space-y-6 text-gray-600">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          <div>
            <h2 className="text-xl font-bold text-brand-brown mb-2">General Terms</h2>
            <p>By accessing and using this website, you agree to be bound by these Terms & Conditions.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-brand-brown mb-2">Products</h2>
            <p>All products are subject to availability. We reserve the right to modify or discontinue products at any time.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-brand-brown mb-2">Pricing</h2>
            <p>All prices are in BDT (৳) and include applicable taxes unless otherwise stated. Prices may change without notice.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-brand-brown mb-2">Orders</h2>
            <p>An order is considered confirmed only after phone verification. We reserve the right to cancel orders that cannot be verified.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-brand-brown mb-2">Contact</h2>
            <p>For questions about these terms, please contact info@baghabari.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
