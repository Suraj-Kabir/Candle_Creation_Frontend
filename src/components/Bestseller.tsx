import { Link } from "react-router-dom";

const Bestseller = () => {
  return (
    <div>
      <h1 className="text-3xl text-center">Our Bestsellers</h1>
      <div className="grid grid-cols-3 gap-10 py-10 px-20">
        {Array(9)
          .fill(10)
          .map((item: any) => (
            <Link key={item} to="/products/product-name" className=" h-[550px] mb-4">
              <div className="relative  overflow-hidden shadow-xl lg:order-2">
                <img
                  src="https://www.misa.in/cdn/shop/files/Sacred-Sanctuary_1_460x.jpg?v=1723101171"
                  alt="Dental preventive care"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex flex-col justify-center items-center gap-0.5 mt-2">
                <h1 className="text-lg font-semibold"> Sacred Sanctuary</h1>
                <p className="text-gray-700 text-sm">Burnt Oak & Sage</p>
                <p className="font-thin text-xs">Rs. 1,860.00</p>
              </div>
            </Link>
          ))}
      </div>

      {/* <div>
        <button>View More</button>
      </div> */}
    </div>
  );
};

export default Bestseller;
