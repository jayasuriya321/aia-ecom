import React from "react";
import ProductCard from "./ProductCard";

export default function ProductList({ products, addToCart }) {
  return (
    <section className="w-full max-w-[1600px] m-auto py-30 px-5">
    <div className="text-center font-semibold text-3xl uppercase">
        <h1>All Products</h1>
    </div>
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 sm:gap-4 md:gap-4 lg:gap-8 pt-8">
      {products.map(product => (
        <ProductCard key={product.id} product={product} addToCart={addToCart} />
      ))}
    </div>
    </section>
  );
}
