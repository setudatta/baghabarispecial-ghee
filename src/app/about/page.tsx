import Link from "next/link";
import Image from "next/image";


export default function AboutPage() {
  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Hero */}
        <div className="text-center mb-12">
          <span className="text-brand-gold font-bold text-sm uppercase tracking-wider">Our Story</span>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-brand-brown mt-2 mb-4">
            About Anil Ghosh&apos;s
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Baghabari Special Ghee — A legacy of authentic taste since 1992
          </p>
        </div>

        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-display font-bold text-brand-brown mb-6">
              A Heritage of Pure Ghee
            </h2>
            <p className="text-gray-600 mb-4">
              Anil Ghosh&apos;s Baghabari Special Ghee is more than just a product — it&apos;s a tradition
              that has been passed down through generations. Since 1992, we have been committed to
              bringing you the authentic taste of Baghabari Gawa Ghee.
            </p>
            <p className="text-gray-600 mb-4">
              Our journey began with a simple mission: to preserve the traditional art of making
              Gawa Ghee from the finest cow milk cream. What started as a family endeavor has now
              become a trusted brand across Bangladesh and beyond.
            </p>
            <p className="text-gray-600">
              Every jar of our ghee represents our dedication to quality, purity, and the rich
              culinary heritage of Bangladesh. We use only 100% pure cow milk cream (malai) and
              traditional methods to create our signature golden ghee.
            </p>
          </div>
          <div className="bg-gradient-to-br from-brand-gold/20 to-brand-cream rounded-2xl p-8">
            <div className="bg-white rounded-xl shadow-xl p-8 text-center">
             
              <div className="w-24 h-24 mx-auto bg-brand-gold rounded-full flex items-center justify-center mb-4">
              <Image
              src="/uploads/logo/logo.png"
              alt="Baghabari Special Ghee"
              width={80}
              height={80}
              className="object-contain scale-140"
              />
            </div>

              <h3 className="font-display text-2xl font-bold text-brand-brown mb-2">Since 1992</h3>
              <p className="text-brand-gold font-bold">Over 30 Years of Trust</p>
              <div className="mt-4 flex justify-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-5 h-5 text-brand-gold" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-display font-bold text-brand-brown text-center mb-8">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Authenticity",
                desc: "We preserve traditional methods of making Gawa Ghee, ensuring every jar carries the genuine taste of Baghabari.",
                icon: "🏛️",
              },
              {
                title: "Quality",
                desc: "100% pure cow milk cream, no additives, no preservatives. Our quality is BSTI Approved (BDS 908:2012).",
                icon: "✨",
              },
              {
                title: "Trust",
                desc: "Over 30 years of serving thousands of families. We earn your trust with every product we deliver.",
                icon: "🤝",
              },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-6 shadow-sm text-center">
                <span className="text-4xl mb-4 block">{item.icon}</span>
                <h3 className="font-display text-xl font-bold text-brand-brown mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Certification */}
        <div className="bg-brand-green text-white rounded-2xl p-8 md:p-12 text-center mb-16">
          <h2 className="text-3xl font-display font-bold mb-4">BSTI Certified Quality</h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-6">
            Our ghee is proudly BSTI Approved (BDS 908:2012), meeting the highest national
            standards for pure ghee production. This certification is a testament to our
            commitment to quality and safety.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-white/10 px-6 py-3 rounded-full">BDS 908:2012</div>
            <div className="bg-white/10 px-6 py-3 rounded-full">100% Pure</div>
            <div className="bg-white/10 px-6 py-3 rounded-full">Hygienic</div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-3xl font-display font-bold text-brand-brown mb-4">
            Experience the Authentic Taste
          </h2>
          <p className="text-gray-600 mb-6">
            Discover why thousands of families trust Anil Ghosh&apos;s Baghabari Special Ghee
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-brand-green text-white px-8 py-3 rounded-lg font-bold hover:bg-brand-green-light transition-colors"
          >
            Shop Now
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
