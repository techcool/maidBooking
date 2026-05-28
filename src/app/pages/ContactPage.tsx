import { Footer } from '../components/Footer';

export function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-grow pt-32">
        <div className="max-w-[1680px] mx-auto px-6 lg:px-12">
          <h1 className="text-5xl font-black text-black mb-4">
            Get in <span className="text-[#F78303]">Touch</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Have questions? We'd love to hear from you.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
            {/* Contact Form */}
            <div>
              <form className="space-y-6">
                <div>
                  <label className="block text-black font-semibold mb-2">Name</label>
                  <input type="text" placeholder="Your name" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#F78303]" />
                </div>
                <div>
                  <label className="block text-black font-semibold mb-2">Email</label>
                  <input type="email" placeholder="your@email.com" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#F78303]" />
                </div>
                <div>
                  <label className="block text-black font-semibold mb-2">Message</label>
                  <textarea placeholder="Your message" rows={5} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#F78303]" />
                </div>
                <button type="submit" className="w-full bg-[#F78303] text-white py-3 rounded-full font-bold hover:bg-[#e07200] transition-colors">
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-black mb-2">Email</h3>
                <p className="text-gray-600">support@maidbooking.com</p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-black mb-2">Phone</h3>
                <p className="text-gray-600">+91 1234 567 890</p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-black mb-2">Address</h3>
                <p className="text-gray-600">123 Main Street<br />Your City, State 12345</p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-black mb-2">Hours</h3>
                <p className="text-gray-600">Monday - Friday: 9AM - 6PM<br />Saturday: 10AM - 4PM<br />Sunday: Closed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
