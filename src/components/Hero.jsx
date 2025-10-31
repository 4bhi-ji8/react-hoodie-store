import React from 'react'

function Hero() {
  return (
    <section className="py-20 flex flex-col items-center text-center">
            {/* heading */}
            <h1 className="text-4xl md:text-5xl font-extrabold text-green-600 mb-4">Your Hoodie. Your Style.</h1>
            {/* subheading */}
            <p className="text-gray-700 text-lg
            md:text-xl max-w-xl">Explore bold, street-ready designs built for comfort and confidence.</p>
            {/* cta button */}
            <button className="bg-green-500 text-white mt-5 px-6 py-3 rounded-full hover:bg-green-600 transition">Order Now</button>
        </section>

        // bg-gray-100 
  )
}

export default Hero