import { FaInstagram } from "react-icons/fa";
import { PiInstagramLogoLight } from "react-icons/pi";
import { Link } from "react-router-dom";

const SocialPage = () => {
  return (
    <div>
      <div className="flex justify-center items-center text-2xl gap-2 py-10">
        We're Social <PiInstagramLogoLight />
      </div>
      <div className="grid grid-cols-3 p-1 gap-px" >
        {Array(6)
          .fill(0)
          .map((_, idx: number) => (
            <Link
              key={idx}
              to="/products/product-name"
              className="group h-[460px] relative block overflow-hidden"
            >
              <div className="relative h-full overflow-hidden shadow-xl lg:order-2">
                <img
                  src="https://www.misa.in/cdn/shop/files/Sacred-Sanctuary_1_460x.jpg?v=1723101171"
                  alt="Collection"
                  className="w-full h-full object-cover transition-transform duration-500 transform group-hover:scale-105"
                />
              </div>

              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/60 transition-colors duration-500">
                <div className="flex justify-center items-center h-full overflow-hidden">
                  <h1 className="text-white text-2xl transform translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                   <FaInstagram />
                  </h1>
                </div>
              </div>
            </Link>
          ))}
      </div>
    </div>
  );
};

export default SocialPage;
