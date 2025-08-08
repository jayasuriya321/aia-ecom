import React from "react";
import { X } from "lucide-react"; // Icon library

export default function CartModal({ cart, closeModal, removeFromCart }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-[#f8f4f2] p-6 w-full max-w-4xl max-h-[80vh] overflow-y-auto relative">
        {/* Close modal */}
        <button
          onClick={closeModal}
          className="absolute top-5 right-6 text-2xl text-gray-500 hover:text-black cursor-pointer"
        >
          ✕
        </button>

        <h2 className="text-2xl font-medium mb-4">Your Cart</h2>

        {cart.length === 0 ? (
          <p>No items in cart.</p>
        ) : (
          <ul className="space-y-6 mt-10">
            {cart.map((item) => (
              <li
                key={item.id}
                className="flex bg-white border-1 border-[#e9e9e9] overflow-hidden relative"
              >
                {/* Product Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-28 w-28 object-contain p-2"
                />

                {/* Product Details */}
                <div className="flex-1 p-4 flex flex-col justify-between">
                  <div>
                    <h3 className="font-medium text-lg">{item.title}</h3>
                    <p className="text-gray-600 text-sm">Rs. {item.price.toFixed(2)}</p>
                  </div>

                </div>

                {/* Remove Icon on Right */}
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="absolute top-4 right-4 bg-teal-900 text-white p-1 hover:bg-teal-800 cursor-pointer"
                >
                  <X size={16} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
