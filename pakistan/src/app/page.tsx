// src/app/page.tsx
"use client";

import React from "react";

const Home = () => {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-900 flex flex-col items-center justify-center px-6 py-12">
      {/* Hero Section */}
      <section className="text-center max-w-4xl">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
          Welcome to <span className="text-blue-600">Online Bazaar</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8">
          Yahan aapko milti hain har tarah ki{" "}
          <span className="font-semibold text-blue-500">online cheezein</span> – 
          electronics, fashion, accessories aur bohot kuch. Easy aur fast delivery ke sath!
        </p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition">
          Start Shopping
        </button>
      </section>

      {/* Categories Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-6xl w-full">
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-blue-600 mb-3">Electronics</h2>
          <p className="text-gray-600">
            Latest mobiles, laptops aur gadgets ek hi jagah par best prices mein.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-blue-600 mb-3">Fashion</h2>
          <p className="text-gray-600">
            Stylish clothes aur accessories jo aapke look ko upgrade karte hain.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-blue-600 mb-3">Home & Living</h2>
          <p className="text-gray-600">
            Furniture, decor aur home essentials jo life ko comfortable banate hain.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 text-gray-500 text-sm">
        © {new Date().getFullYear()} Online Bazaar. All rights reserved.
      </footer>
    </main>
  );
};

export default Home;
