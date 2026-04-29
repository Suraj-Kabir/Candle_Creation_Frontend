import Logo from "../assets/NewLogo.png";
import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white box-border py-10">
      <div className="grid max-sm:grid-cols-1 grid-cols-3 gap-20 p-5 sm:px-20">
        {/* Logo + Description */}
        <div>
          <img src={Logo} className="w-38 mb-4" />
          <p className="text-xs mb-4 leading-5">
            Discover Candles Creations’s luxury candles; hand-poured with
            natural soy wax and clean, long-lasting fragrances.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 text-sm py-4">
            <a href="#" className="hover:text-pink-400 transition">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-blue-500 transition">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-sky-400 transition">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-red-500 transition">
              <FaYoutube />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-4 box-border px-20 ">
          <h1 className="text-[17px]  font-semibold">Quick Links</h1>
          <div className="flex flex-col text-xs gap-2">
            <a href="#" className="hover:text-gray-400 transition">
              Home
            </a>
            <a href="#" className="hover:text-gray-400 transition">
              Candles
            </a>
                  <a href="/collection">Our Story</a>
            <a href="#" className="hover:text-gray-400 transition">
           Terms & Conditions
            </a>
            <a href="#" className="hover:text-gray-400 transition">
             Return Policy
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4 box-border px-20 ">
          <h1 className="text-[17px]  font-semibold">Contact Us</h1>

          <div className="flex flex-col text-xs gap-2">
            <p>+91-9876543210</p>
            <p>candlescreations63@gmail.com</p>
            <p>Lucknow, India</p>
          </div>
        </div>
      </div>
      <div className="pt-4 border-t opacity-70">
<h1 className="text-center text-xs   ">
        ©2025 Candles Creations. All Rights Reserved.
      </h1>
      </div>

      
    </footer>
  );
};

export default Footer;
