import React from "react";

const Order = () => {
  return (
    <div className="py-11 px-30 ">
      <h1 className="font-bold text-xl">Orders</h1>
      <div className="bg-white p-6  my-8 space-y-3 rounded-lg text-center border border-gray-200">
        <div className="text-sm">
          <label className="text-gray-800 text-lg font-semibold">No orders yet</label>
          <p className="text-gray-500">Go to store to place an order.</p>
        </div>
      </div>
    </div>
  );
};

export default Order;
