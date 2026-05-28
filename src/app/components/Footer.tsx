import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer id="about" className="bg-[#1E2024] text-white">
      <div className="max-w-[1680px] mx-auto px-6 lg:px-12 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="text-3xl font-bold mb-4">
              <span style={{ color: '#FFFFFF' }}>Maid</span>
              <span
                style={{
                  background: 'linear-gradient(90deg, #F78303 0%, #FFB500 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Booking
              </span>
            </div>
            <p className="text-gray-400 mb-6">
              Your trusted partner for verified domestic help services across India.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#F78303] transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#F78303] transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#F78303] transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#F78303] transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-4">Services</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-[#F78303] transition-colors">Maids</a></li>
              <li><a href="#" className="hover:text-[#F78303] transition-colors">Nannies</a></li>
              <li><a href="#" className="hover:text-[#F78303] transition-colors">Japa Maids</a></li>
              <li><a href="#" className="hover:text-[#F78303] transition-colors">Security Guards</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-4">Company</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#about" className="hover:text-[#F78303] transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-[#F78303] transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-[#F78303] transition-colors">Blog</a></li>
              <li><a href="#contact" className="hover:text-[#F78303] transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-4">Legal</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-[#F78303] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#F78303] transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-[#F78303] transition-colors">Refund Policy</a></li>
              <li><a href="#" className="hover:text-[#F78303] transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-400 text-sm">
            © 2026 MaidBooking. All rights reserved. | maidbookings.com
          </div>
          <div className="text-gray-400 text-sm">
            Made with ❤️ for Indian families
          </div>
        </div>
      </div>
    </footer>
  );
}
