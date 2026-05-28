import { Footer } from '../components/Footer';

export function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-grow pt-32">
        <div className="max-w-[1680px] mx-auto px-6 lg:px-12">
          <h1 className="text-5xl font-black text-black mb-4">
            About <span className="text-[#F78303]">MaidBooking</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl">
            We're revolutionizing household services by connecting trusted professionals with customers who deserve quality care.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div>
              <h3 className="text-2xl font-black text-[#F78303] mb-3">Our Mission</h3>
              <p className="text-gray-700">To make professional household services accessible, affordable, and reliable for everyone.</p>
            </div>
            <div>
              <h3 className="text-2xl font-black text-[#F78303] mb-3">Our Values</h3>
              <p className="text-gray-700">Trust, transparency, and quality service are at the core of everything we do.</p>
            </div>
            <div>
              <h3 className="text-2xl font-black text-[#F78303] mb-3">Our Promise</h3>
              <p className="text-gray-700">We ensure every customer receives exceptional service with verified and trained professionals.</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
