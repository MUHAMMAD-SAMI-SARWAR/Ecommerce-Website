import React from 'react'

import { Link } from 'react-router-dom'

const AboutUs = () => {
  return (
    <div className='min-h-screen bg-[#fefae0]'>

      {/* Hero Section */}
      <section className='bg-black text-white px-6 py-20 text-center'>
        <p className='text-[#e26d5c] font-semibold tracking-widest uppercase mb-3'>
          About Us
        </p>

        <h1 className='text-4xl md:text-6xl font-bold mb-6'>
          Style That Speaks For You
        </h1>

        <p className='max-w-2xl mx-auto text-gray-300 text-lg leading-7'>
          Welcome to our store — your destination for fashion, beauty,
          fragrances and sports essentials. We believe great style should
          be simple, affordable and accessible to everyone.
        </p>
      </section>


      {/* Our Story */}
      <section className='max-w-6xl mx-auto px-6 py-16'>
        <div className='grid md:grid-cols-2 gap-12 items-center'>

          <div>
            <p className='text-[#e26d5c] font-bold uppercase tracking-wider mb-2'>
              Our Story
            </p>

            <h2 className='text-3xl md:text-4xl font-bold mb-5'>
              More Than Just A Store
            </h2>

            <p className='text-gray-600 leading-7 mb-4'>
              We started with a simple idea: creating a place where
              everyone can discover products that match their personality
              and lifestyle.
            </p>

            <p className='text-gray-600 leading-7'>
              From everyday fashion to elegant fragrances and sports
              essentials, we carefully bring different collections
              together so you can find everything you need in one place.
            </p>
          </div>

          <div className='bg-white rounded-3xl shadow-[0_5px_30px_rgba(0,0,0,0.1)] p-10 text-center'>
            <div className='text-6xl mb-5'>
              ✨
            </div>

            <h3 className='text-2xl font-bold mb-3'>
              Your Style, Your Choice
            </h3>

            <p className='text-gray-500 leading-6'>
              Discover products that make you feel confident,
              comfortable and uniquely you.
            </p>
          </div>

        </div>
      </section>


      {/* Stats */}
      <section className='bg-white py-14 px-6'>
        <div className='max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center'>

          <div>
            <h2 className='text-4xl font-bold text-[#e26d5c]'>
              100+
            </h2>
            <p className='text-gray-600 mt-2'>
              Products
            </p>
          </div>

          <div>
            <h2 className='text-4xl font-bold text-[#e26d5c]'>
              4
            </h2>
            <p className='text-gray-600 mt-2'>
              Collections
            </p>
          </div>

          <div>
            <h2 className='text-4xl font-bold text-[#e26d5c]'>
              24/7
            </h2>
            <p className='text-gray-600 mt-2'>
              Support
            </p>
          </div>

          <div>
            <h2 className='text-4xl font-bold text-[#e26d5c]'>
              100%
            </h2>
            <p className='text-gray-600 mt-2'>
              Customer Focus
            </p>
          </div>

        </div>
      </section>


      {/* Our Values */}
      <section className='max-w-6xl mx-auto px-6 py-16'>

        <div className='text-center mb-10'>
          <p className='text-[#e26d5c] font-bold uppercase tracking-wider'>
            What We Believe
          </p>

          <h2 className='text-3xl md:text-4xl font-bold mt-2'>
            Our Values
          </h2>
        </div>


        <div className='grid md:grid-cols-3 gap-7'>

          {/* Card 1 */}
          <div className='bg-white p-8 rounded-2xl text-center shadow-[0_3px_25px_rgba(0,0,0,0.08)] hover:-translate-y-2 transition-transform duration-200'>
            <div className='text-4xl mb-4'>
              💎
            </div>

            <h3 className='text-xl font-bold mb-3'>
              Quality
            </h3>

            <p className='text-gray-600 leading-6'>
              We focus on bringing products that combine style,
              quality and value.
            </p>
          </div>


          {/* Card 2 */}
          <div className='bg-white p-8 rounded-2xl text-center shadow-[0_3px_25px_rgba(0,0,0,0.08)] hover:-translate-y-2 transition-transform duration-200'>
            <div className='text-4xl mb-4'>
              ❤️
            </div>

            <h3 className='text-xl font-bold mb-3'>
              Customer First
            </h3>

            <p className='text-gray-600 leading-6'>
              Our customers are at the heart of everything we do.
            </p>
          </div>


          {/* Card 3 */}
          <div className='bg-white p-8 rounded-2xl text-center shadow-[0_3px_25px_rgba(0,0,0,0.08)] hover:-translate-y-2 transition-transform duration-200'>
            <div className='text-4xl mb-4'>
              🚀
            </div>

            <h3 className='text-xl font-bold mb-3'>
              Always Growing
            </h3>

            <p className='text-gray-600 leading-6'>
              We continuously improve our collections and shopping
              experience.
            </p>
          </div>

        </div>
      </section>


      {/* Collections */}
      <section className='bg-black text-white py-16 px-6 text-center'>

        <h2 className='text-3xl md:text-4xl font-bold mb-5'>
          Something For Everyone
        </h2>

        <p className='text-gray-300 max-w-2xl mx-auto mb-8'>
          Explore our collections and find your next favorite product.
        </p>

        <div className='flex flex-wrap justify-center gap-4'>

          <span className='bg-[#e26d5c] px-6 py-3 rounded-full'>
            Men
          </span>

          <span className='bg-[#e26d5c] px-6 py-3 rounded-full'>
            Women
          </span>

          <span className='bg-[#e26d5c] px-6 py-3 rounded-full'>
            Perfumes
          </span>

          <span className='bg-[#e26d5c] px-6 py-3 rounded-full'>
            Sports
          </span>

        </div>

      </section>


      {/* CTA */}
      <section className='text-center px-6 py-16'>

        <h2 className='text-3xl md:text-4xl font-bold mb-4'>
          Ready To Find Your Style?
        </h2>

        <p className='text-gray-600 mb-7'>
          Explore our collections and discover something you love.
        </p>

        <button className='bg-[#e26d5c] text-white px-7 py-3 rounded-xl font-semibold hover:bg-[#d7394e] transition-colors duration-150 active:scale-95'>
          <Link to='/collections'>Explore Collections</Link>
        </button>

      </section>

    </div>
  )
}

export default AboutUs
