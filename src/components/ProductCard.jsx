import React from "react";

export default function ProductCard({ product, addToCart }) {
  return (
    <div className="bg-white p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12 flex flex-col border-1 border-[#e9e9e9] text-center">
      <img src={product.image} alt={product.title} className="h-[200px] sm:h-[250px] md:h-[300px] lg:h-[350px] object-contain mb-8" />
      <h2 className="text-sm font-base mb-3">{product.title}</h2>
      <p className="text-gray-600 font-medium mb-6">${product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="font-base capitalize mt-auto bg-black text-white py-3 px-4 hover:bg-[#00393b] cursor-pointer"
      >
        Add to Cart
      </button>
    </div>
  );
}
