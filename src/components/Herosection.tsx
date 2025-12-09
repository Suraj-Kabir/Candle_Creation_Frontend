
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Herosection = () => {


  return (
    <section className="text-white">
      <div className="flex flex-row justify-between h-full relative box-border">
        <div className="absolute z-5 top-1/2 transform -translate-y-1/2 flex flex-row justify-between w-full gap-4 box-border">
          <button className="text-gray-300 hover:text-white cursor-pointer  text-2xl flex items-center m-4 py-10">
            <FaChevronLeft className="" />
          </button>
          <button className="text-gray-300 hover:text-white cursor-pointer  text-2xl flex items-center m-4 py-10">
            <FaChevronRight />
          </button>
        </div>
        <div className="w-full h-full">
          <img
            className="object-contain w-full h-full"
            src="https://www.misa.in/cdn/shop/files/Desktop_Banners_1520_x_650_px__20241206_153905_0000_1512x.png?v=1733560550"
          />
        </div>
      </div>
    </section>
  );
};

export default Herosection;
