import { Link } from "react-router-dom";
import { FaFacebook, FaTwitterSquare, FaInstagram } from "react-icons/fa";

const FooterSection = () => (
  <footer className="bg-gray-900 text-gray-300 py-10 mt-20">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
      {/* Brand / About */}
      <div>
        <Link to="/">
          <h2 className="text-2xl font-bold text-white">DishDiscovery</h2>
        </Link>
        <p className="mt-3 text-sm text-gray-400">
          Discover and enjoy delicious home-cooked meals from passionate cooks
          in your area.
        </p>
      </div>

      {/* Quick Links */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
        <ul className="space-y-2 text-sm">
          <li>
            <Link to="/" className="hover:text-login transition">
              Home
            </Link>
          </li>
          <li>
            <Link to="/chefPortal" className="hover:text-login transition">
              Become a Cook
            </Link>
          </li>
          <li>
            <Link to="/cart" className="hover:text-login transition">
              Cart
            </Link>
          </li>
        </ul>
      </div>

      {/* Social Media */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
        <div className="flex gap-4 text-xl">
          <a href="/" className="hover:text-login transition">
            <FaFacebook />
          </a>
          <a href="/" className="hover:text-login transition">
            <FaInstagram />
          </a>
          <a href="/" className="hover:text-login transition">
            <FaTwitterSquare />
          </a>
        </div>
      </div>
    </div>

    {/* Bottom Line */}
    <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm text-gray-500">
      © {new Date().getFullYear()} DishDiscovery. All rights reserved.
    </div>
  </footer>
);

export default FooterSection;
