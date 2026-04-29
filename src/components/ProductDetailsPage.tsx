import React from "react";

const ProductDetailsPage = () => {
  const [selectedTab, setSelectedTab] = React.useState("Description");
  return (
    <section className="px-20 bg-[#f7f3f4] py-[75px]">
      <div className="grid grid-cols-2 gap-4">
        <div className=" flex flex-row px-10">
          <div className="flex flex-col justify-center gap-2">
            {Array(4)
              .fill(0)
              .map((item: any) => (
                <div key={item}> 
                  <img
              
                  src="https://www.misa.in/cdn/shop/files/Sacred-Sanctuary_1_460x.jpg?v=1723101171"
                  alt="product image"
                  className="w-12 h-18 object-cover rounded-md"
                />
                </div>
               
              ))}
          </div>
          <div className="flex-1 overflow-hidden h-[600px] px-4 ">
            <img
              src="https://www.misa.in/cdn/shop/files/Sacred-Sanctuary_1_460x.jpg?v=1723101171"
              alt="product image"
              className="w-full h-full object-cover bg-no-repeat mb-4"
            />
          </div>
        </div>
        <div className="box-border pr-38 pl-10 py-10 flex flex-col gap-2">
          <h1 className="text-2xl">Love Potion</h1>
          <p>Vanilla & Cinnamon</p>
          <p className="text-end">Rs. 1,860.00</p>
          <button
            className="block w-full px-5 py-2 border border-black text-[14px] font-semibold cursor-pointer
            text-center
                mt-4    bg-gray-50"
          >
            Add to Cart
          </button>
          <button
            className="block w-full px-5 py-2 border border-gray-300 text-[14px] font-semibold cursor-pointer
            text-center
                text-white  mb-14   bg-black"
          >
            Buy Now
          </button>
          <div className="flex flex-row flex-wrap gap-4 mb-4">
            <div>
              <h1
                onClick={() => setSelectedTab("Description")}
                className={`text-[13px]   ${
                  selectedTab === "Description"
                    ? "font-bold text-gray-800"
                    : "font-semibold text-gray-500 "
                } mt-4 mb-2`}
              >
                Description
              </h1>
              <div className="h-px bg-black"></div>
            </div>
            <div>
              <h1
                onClick={() => setSelectedTab("Behind The Scenes")}
                className={`text-[13px] ${
                  selectedTab === "Behind The Scenes"
                    ? "font-bold text-gray-800"
                    : "font-semibold text-gray-500 "
                } mt-4 mb-2`}
              >
                Behind The Scenes
              </h1>
              <div className="h-px bg-black"></div>
            </div>
            <div>
              <h1
                onClick={() => setSelectedTab("Specifications")}
                className={`text-[13px]  ${
                  selectedTab === "Specifications"
                    ? "font-bold text-gray-800"
                    : "font-semibold text-gray-500 "
                } mt-4 mb-2`}
              >
                Specifications
              </h1>
              <div className="h-px bg-black"></div>
            </div>
            <div>
              <h1
                onClick={() => setSelectedTab("Shipping and Returns")}
                className={`text-[13px]  ${
                  selectedTab === "Shipping and Returns"
                    ? "font-bold text-gray-800"
                    : "font-semibold text-gray-500 "
                } mt-4 mb-2`}
              >
                Shipping and Returns
              </h1>
              <div className="h-px bg-black"></div>
            </div>
          </div>
          <div>
            {selectedTab === "Description" && (
              <div className="text-[12px] text-gray-400">
                <p>
                  Love Potion's floral notes are synchronously intense and
                  refined. The bouquet of Roses matched with Apple Blossom
                  creates that perfect date night vibe. This one is for keeps.
                </p>
              </div>
            )}

            {selectedTab === "Behind The Scenes" && (
              <div className="text-[12px] text-gray-400">
                <p> Made in the USA </p>
                <p>Fine quality essential oils</p>
                <p>
                  Custom coconut and natural wax blend that burns clean and
                  lasts long
                </p>
                <p>Unique fragrances with a balanced throw</p>
                <p> Animal and environment friendly manufacturing</p>
                <p> Premium jars and packaging</p>
              </div>
            )}
            {selectedTab === "Specifications" && (
              <div className="text-[12px] text-gray-400">
                <p>Notes: Rose and Apple Blossom</p>
                <p>Style: Floral and Sensual </p>
                <p> Lid: Matte Black (metal)</p>
                <p>Net Weight: 400 gm / 14.1 oz</p>
                <p>Burn Time: ≈ 70 hours</p>
              </div>
            )}
            {selectedTab === "Shipping and Returns" && (
              <div className="text-[12px] text-gray-400">
                <p> Free shipping on orders above Rs. 1000.</p>
                <p>Cash on delivery available.</p>
                <p> Expected delivery within 4-5 days.</p>
                <p> For urgent deliveries,call +91 62323 62323</p>
                <p>Easy Returns</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetailsPage;
