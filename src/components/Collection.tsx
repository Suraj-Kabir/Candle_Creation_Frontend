import React from "react";
import Header from "./Header";
import { Link } from "react-router-dom";

const Collection = () => {
  return (
    <div>
      {/* <Header /> */}
      <div className="py-10 mt-[75px]">
        <h1 className="text-3xl text-center">Collections</h1>
        <div className="grid grid-cols-3 gap-10 py-10 px-20">
          {Array(9)
            .fill(0)
            .map((_, idx: number) => (
              <Link
                key={idx}
                to="/products/product-name"
                className="group h-[550px] mb-4 relative block overflow-hidden"
              >
                <div className="relative h-full overflow-hidden shadow-xl lg:order-2">
                  <img
                    src="https://www.misa.in/cdn/shop/files/Sacred-Sanctuary_1_460x.jpg?v=1723101171"
                    alt="Collection"
                    className="w-full h-full object-cover transition-transform duration-500 transform group-hover:scale-105"
                  />
                </div>

                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-500">
                  <div className="flex justify-center items-center h-full overflow-hidden">
                    <h1 className="text-white text-2xl transform translate-y-6 opcity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                      Collection Name
                    </h1>
                  </div>
                </div>
              </Link>
            ))}
        </div>

        <div>
          <button>View More</button>
        </div>
      </div>
    </div>
  );
};

export default Collection;
