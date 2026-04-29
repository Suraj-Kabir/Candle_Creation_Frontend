const CartPage = () => {
  return (
    <div className=" py-20 px-64">
      <div className="pt-14 pb-10 box-border border-b border-gray-500">
        <h1 className="text-3xl text-center ">Shopping Cart</h1>
      </div>
      <div className=" pt-8 text-sm box-border border-b border-gray-500 flex flex-row justify-between items-end">
        <div>Product</div>
        <div className="flex flex-row text-end gap-10">
          <p className="w-32 text-end ">Price</p>
          <p className="w-38">Quantity</p>
          <p className="w-32 text-end  ">Total</p>
        </div>
      </div>

      <div className="py-4 text-sm">
        <div className=" mb-2 box-border flex flex-row justify-between items-start">
          <div className="flex flex-row gap-4">
            <img
              className="aspect-[4/5] w-24"
              src="https://www.misa.in/cdn/shop/products/PicsArt_08-17-12.18.31_460x.jpg?v=1629144263"
            />
            <div>
              <p>Silent Whisper</p>
              <p>100 gm</p>
            </div>
          </div>
          <div className="flex flex-row  text-end gap-10">
            <p className="w-32 ">Rs. 790.00</p>
            <p className="w-38">
              <div className="border text-center flex flex-row justify-between box-border px-5  py-3 border-gray-300">
                <button>-</button>
                <p>1</p>
                <button>+</button>
              </div>
              <div className="flex justify-center py-1">
                <p className="text-center border-b inline-block">Remove</p>
              </div>
            </p>
            <p className="w-32 text-end">Rs. 790.00</p>
          </div>
        </div>
        <div className=" mb-2 box-border  flex flex-row justify-between items-start">
          <div className="flex flex-row gap-4">
            <img
              className="aspect-[4/5] w-24"
              src="https://www.misa.in/cdn/shop/products/PicsArt_08-17-12.18.31_460x.jpg?v=1629144263"
            />
            <div>
              <p>Silent Whisper</p>
              <p>100 gm</p>
            </div>
          </div>
          <div className="flex flex-row  text-end gap-10">
            <p className="w-32 ">Rs. 790.00</p>
            <p className="w-38">
              <div className="border text-center flex flex-row justify-between box-border px-5  py-3 border-gray-300">
                <button>-</button>
                <p>1</p>
                <button>+</button>
              </div>
            </p>
            <p className="w-32 text-end">Rs. 790.00</p>
          </div>
        </div>
        <div className=" mb-2 box-border  flex flex-row justify-between items-start">
          <div className="flex flex-row gap-4">
            <img
              className="aspect-[4/5] w-24"
              src="https://www.misa.in/cdn/shop/products/PicsArt_08-17-12.18.31_460x.jpg?v=1629144263"
            />
            <div>
              <p>Silent Whisper</p>
              <p>100 gm</p>
            </div>
          </div>
          <div className="flex flex-row  text-end gap-10">
            <p className="w-32 ">Rs. 790.00</p>
            <p className="w-38">
              <div className="border text-center flex flex-row justify-between box-border px-5  py-3 border-gray-300">
                <button>-</button>
                <p>1</p>
                <button>+</button>
              </div>
            </p>
            <p className="w-32 text-end">Rs. 790.00</p>
          </div>
        </div>
        <div className=" mb-2 box-border  flex flex-row justify-between items-start">
          <div className="flex flex-row gap-4">
            <img
              className="aspect-[4/5] w-24"
              src="https://www.misa.in/cdn/shop/products/PicsArt_08-17-12.18.31_460x.jpg?v=1629144263"
            />
            <div>
              <p>Silent Whisper</p>
              <p>100 gm</p>
            </div>
          </div>
          <div className="flex flex-row  text-end gap-10">
            <p className="w-32 ">Rs. 790.00</p>
            <p className="w-38">
              <div className="border text-center flex flex-row justify-between box-border px-5  py-3 border-gray-300">
                <button>-</button>
                <p>1</p>
                <button>+</button>
              </div>
            </p>
            <p className="w-32 text-end">Rs. 790.00</p>
          </div>
        </div>
      </div>

      <div className=" pt-8 box-border border-b border-gray-500 flex flex-row justify-between items-end mb-6">
        <div>Subtotal</div>
        <div className="flex flex-row  gap-20">
          <p>Rs. 3,120.00</p>
        </div>
      </div>
      <p className="text-center">
        Tax included. Shipping calculated at checkout.
      </p>

      <div className="flex justify-center items-center mt-4">
        <button className="w-72 bg-black text-white py-3">CHECKOUT</button>
      </div>
    </div>
  );
};

export default CartPage;
