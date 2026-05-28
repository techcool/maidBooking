import { useState, useEffect } from "react";
import { Menu, X, Search } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { label: "HOME", path: "/" },
  { label: "SERVICES", path: "/services" },
  { label: "ABOUT", path: "/about" },
  { label: "BLOG", path: "/blog" },
  { label: "CONTACT", path: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const windowHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      setScrollProgress(
        windowHeight > 0 ? (window.scrollY / windowHeight) * 100 : 0,
      );
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white/80 shadow-md backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <div className="max-w-[1680px] mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex flex-col leading-tight">
              <div className="text-2xl font-black tracking-tight">
                <span className="text-black">Maid</span>
                <span className="text-[#F78303]">Booking</span>
              </div>
              <span className="text-[10px] text-gray-400 tracking-widest uppercase">
                Book. Relax. Repeat.
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-full text-md font-medium transition-all duration-200 ${
                    location.pathname === link.path
                      ? "bg-[#F78303] text-white"
                      : "text-gray-700 hover:text-[#F78303]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right Side */}
            <div className="hidden md:flex items-center gap-4">
              <Search
                size={20}
                className="text-gray-500 cursor-pointer hover:text-[#F78303] transition-colors"
              />
              <button className="bg-[#F78303] text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#e07200] transition-colors whitespace-nowrap">
                LOGIN | REGISTRATION
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden text-gray-700"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t overflow-hidden"
            >
              <div className="px-6 py-4 space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block w-full text-left px-4 py-2 rounded-full text-sm font-medium ${
                      location.pathname === link.path
                        ? "bg-[#F78303] text-white"
                        : "text-gray-700"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <button className="w-full bg-[#F78303] text-white px-5 py-3 rounded-full text-sm font-semibold mt-2">
                  LOGIN | REGISTRATION
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-[#F78303] z-[60] transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />
    </>
  );
}
