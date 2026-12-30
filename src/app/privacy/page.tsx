export default function PrivacyPage() {
  return (
    <div className="py-8">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-4xl font-display font-bold text-brand-brown mb-8">Privacy Policy</h1>
        <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 space-y-6 text-gray-600">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          <div>
            <h2 className="text-xl font-bold text-brand-brown mb-2">Information We Collect</h2>
            <p>We collect information you provide directly, such as name, email, phone number, and delivery address when you place an order or create an account.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-brand-brown mb-2">How We Use Your Information</h2>
            <p>We use your information to process orders, deliver products, send order updates, and improve our services.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-brand-brown mb-2">Data Protection</h2>
            <p>We implement appropriate security measures to protect your personal information. We do not sell or share your data with third parties for marketing purposes.</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-brand-brown mb-2">Contact Us</h2>
            <p>For privacy-related questions, please contact us at info@baghabari.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
