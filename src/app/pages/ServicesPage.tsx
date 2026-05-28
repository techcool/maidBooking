import { Footer } from '../components/Footer';

export function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-grow pt-32">
        <div className="max-w-[1680px] mx-auto px-6 lg:px-12">
          <h1 className="text-5xl font-black text-black mb-4">
            Our <span className="text-[#F78303]">Services</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Comprehensive cleaning and household services tailored to your needs.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {['Regular Cleaning', 'Deep Cleaning', 'Post-Renovation', 'Laundry Service', 'Specialized Care', 'Customized Plans'].map((service) => (
              <div key={service} className="bg-gray-100 p-8 rounded-lg hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-black mb-3">{service}</h3>
                <p className="text-gray-600">Professional service tailored to your specific needs.</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
